using System.Text.Json;
using Kurz.Components;
using Kurz.Services;
using Microsoft.AspNetCore.Server.Kestrel.Core;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents();
builder.Services.AddSingleton<LabRuntime>();
builder.WebHost.UseUrls(builder.Configuration["urls"] ?? "http://127.0.0.1:8780");
builder.WebHost.ConfigureKestrel(options =>
{
    options.Limits.MaxRequestBodySize = 2 * 1024 * 1024;
    options.Limits.MaxConcurrentConnections = 200;
    options.Limits.MaxConcurrentUpgradedConnections = 20;
    options.Limits.RequestHeadersTimeout = TimeSpan.FromSeconds(15);
    options.Limits.KeepAliveTimeout = TimeSpan.FromMinutes(2);
    options.Limits.Http2.MaxStreamsPerConnection = 100;
    options.Limits.Http2.MaxRequestHeaderFieldSize = 8 * 1024;
});

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
}

app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseAntiforgery();
app.UseStaticFiles();

app.MapGet("/lab/health", (LabRuntime lab) => Results.Json(lab.Health()));

app.MapPost("/lab/run", async (HttpRequest request, LabRuntime lab, CancellationToken ct) =>
{
    using var doc = await JsonDocument.ParseAsync(request.Body, cancellationToken: ct);
    var result = await lab.RunAsync(doc.RootElement, ct);
    return Results.Json(result);
}).DisableAntiforgery();

app.MapPost("/lab/stop", async (HttpRequest request, LabRuntime lab, CancellationToken ct) =>
{
    using var doc = await JsonDocument.ParseAsync(request.Body, cancellationToken: ct);
    var runId = doc.RootElement.TryGetProperty("runId", out var id) ? id.GetString() : null;
    lab.Stop(runId);
    return Results.Json(new { ok = true });
}).DisableAntiforgery();

app.Map("/lab/proxy/{runId}/{**path}", async (string runId, string? path, HttpContext ctx, LabRuntime lab) =>
{
    await lab.ProxyAsync(ctx, runId, path);
});

app.MapStaticAssets();
app.MapRazorComponents<App>();

app.Lifetime.ApplicationStopping.Register(() =>
{
    app.Services.GetRequiredService<LabRuntime>().Dispose();
});

app.Run();
