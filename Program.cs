using System.Text.Json;
using Kurz.Components;
using Kurz.Services;
using Microsoft.AspNetCore.HttpOverrides;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents();
builder.Services.AddSingleton<LabRuntime>();
builder.Services.AddLabRateLimiter();
builder.Services.AddOutputCache(options =>
{
    options.AddBasePolicy(policy => policy.NoCache());
    options.AddPolicy(HostSecurity.PageCachePolicy, policy => policy
        .Expire(TimeSpan.FromSeconds(20))
        .SetVaryByQuery(Array.Empty<string>())
        .Tag("pages"));
});
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor
        | ForwardedHeaders.XForwardedProto
        | ForwardedHeaders.XForwardedHost;
    // App Service a Container Apps ukončují TLS na proxy. Přímý přístup z internetu sem nepatří.
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});
if (!builder.Environment.IsDevelopment())
{
    builder.Services.AddHttpsRedirection(options => options.HttpsPort = 443);
}

if (builder.Environment.IsDevelopment())
{
    builder.WebHost.UseUrls(builder.Configuration["urls"] ?? "http://127.0.0.1:8780");
}
else
{
    var port = Environment.GetEnvironmentVariable("PORT");
    if (!string.IsNullOrWhiteSpace(port))
    {
        builder.WebHost.UseUrls("http://0.0.0.0:" + port);
    }
}

builder.WebHost.ConfigureKestrel(options =>
{
    options.Limits.MaxRequestBodySize = 2 * 1024 * 1024;
    options.Limits.MaxConcurrentConnections = 200;
    options.Limits.MaxConcurrentUpgradedConnections = 20;
    options.Limits.MaxRequestHeaderCount = 64;
    options.Limits.MaxRequestHeadersTotalSize = 16 * 1024;
    options.Limits.RequestHeadersTimeout = TimeSpan.FromSeconds(15);
    options.Limits.KeepAliveTimeout = TimeSpan.FromMinutes(2);
    options.Limits.Http2.MaxStreamsPerConnection = 50;
    options.Limits.Http2.MaxRequestHeaderFieldSize = 8 * 1024;
    options.Limits.Http2.KeepAlivePingDelay = TimeSpan.FromSeconds(30);
    options.Limits.Http2.KeepAlivePingTimeout = TimeSpan.FromSeconds(15);
});

var app = builder.Build();

app.UseForwardedHeaders();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    app.UseHsts();
    app.UseHttpsRedirection();
}

app.UseHostSecurity();
app.UseRateLimiter();
app.UseOutputCache();
app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseAntiforgery();
app.UseStaticFiles(HostSecurity.CachedStaticFiles());

app.MapGet("/lab/health", (LabRuntime lab, IConfiguration config, IHostEnvironment env) =>
    Results.Json(lab.Health(HostSecurity.AllowLabServerRun(config, env))))
    .CacheOutput(policy => policy.NoCache());

app.MapPost("/lab/run", async (HttpRequest request, LabRuntime lab, IConfiguration config, IHostEnvironment env, CancellationToken ct) =>
{
    if (!HostSecurity.AllowLabServerRun(config, env))
    {
        return Results.Json(new { ok = false, error = "Laboratoř na tomto nasazení nespouští kód na serveru." }, statusCode: StatusCodes.Status403Forbidden);
    }

    try
    {
        using var doc = await JsonDocument.ParseAsync(request.Body, cancellationToken: ct);
        var result = await lab.RunAsync(doc.RootElement, ct);
        return Results.Json(result);
    }
    catch (JsonException)
    {
        return Results.BadRequest(new { ok = false, error = "Tělo požadavku není platný JSON." });
    }
}).DisableAntiforgery().CacheOutput(policy => policy.NoCache());

app.MapPost("/lab/stop", async (HttpRequest request, LabRuntime lab, IConfiguration config, IHostEnvironment env, CancellationToken ct) =>
{
    if (!HostSecurity.AllowLabServerRun(config, env))
    {
        return Results.Json(new { ok = false, error = "Laboratoř na tomto nasazení nespouští kód na serveru." }, statusCode: StatusCodes.Status403Forbidden);
    }

    try
    {
        using var doc = await JsonDocument.ParseAsync(request.Body, cancellationToken: ct);
        var runId = doc.RootElement.TryGetProperty("runId", out var id) ? id.GetString() : null;
        lab.Stop(runId);
        return Results.Json(new { ok = true });
    }
    catch (JsonException)
    {
        return Results.BadRequest(new { ok = false, error = "Tělo požadavku není platný JSON." });
    }
}).DisableAntiforgery().CacheOutput(policy => policy.NoCache());

app.Map("/lab/proxy/{runId}/{**path}", async (string runId, string? path, HttpContext ctx, LabRuntime lab, IConfiguration config, IHostEnvironment env) =>
{
    if (!HostSecurity.AllowLabServerRun(config, env))
    {
        ctx.Response.StatusCode = StatusCodes.Status403Forbidden;
        await ctx.Response.WriteAsJsonAsync(new { ok = false, error = "Laboratoř na tomto nasazení nespouští kód na serveru." });
        return;
    }

    await lab.ProxyAsync(ctx, runId, path);
}).CacheOutput(policy => policy.NoCache());

app.MapStaticAssets();
app.MapRazorComponents<App>().CacheOutput(HostSecurity.PageCachePolicy);

app.Lifetime.ApplicationStopping.Register(() =>
{
    app.Services.GetRequiredService<LabRuntime>().Dispose();
});

app.Run();
