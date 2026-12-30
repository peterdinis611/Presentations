using System.Net;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;

namespace Kurz.Services;

public static class HostSecurity
{
    public const string PageCachePolicy = "pages";

    private static readonly string[] LocalOrigins =
    [
        "http://127.0.0.1:8780",
        "http://localhost:8780",
    ];

    public static bool AllowLabServerRun(IConfiguration config, IHostEnvironment env)
    {
        // Veřejné nasazení nespouští studentský kód na serveru. Lokální Development ano.
        if (!env.IsDevelopment()) return false;
        return config.GetValue("Lab:AllowServerRun", true);
    }

    public static void AddLabRateLimiter(this IServiceCollection services)
    {
        services.AddRateLimiter(options =>
        {
            options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
            options.OnRejected = async (ctx, token) =>
            {
                ctx.HttpContext.Response.Headers.RetryAfter = "15";
                ctx.HttpContext.Response.Headers.CacheControl = "no-store";
                await ctx.HttpContext.Response.WriteAsJsonAsync(new
                {
                    ok = false,
                    error = "Příliš mnoho požadavků. Zkus to za chvíli.",
                }, token);
            };

            options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(httpContext =>
            {
                var ip = ClientKey(httpContext);
                var path = httpContext.Request.Path;

                if (path.StartsWithSegments("/lab/run"))
                {
                    return RateLimitPartition.GetFixedWindowLimiter("run:" + ip, _ => new FixedWindowRateLimiterOptions
                    {
                        PermitLimit = 12,
                        Window = TimeSpan.FromMinutes(1),
                        QueueLimit = 0,
                    });
                }

                if (path.StartsWithSegments("/lab"))
                {
                    return RateLimitPartition.GetFixedWindowLimiter("lab:" + ip, _ => new FixedWindowRateLimiterOptions
                    {
                        PermitLimit = 90,
                        Window = TimeSpan.FromMinutes(1),
                        QueueLimit = 0,
                    });
                }

                return RateLimitPartition.GetFixedWindowLimiter("web:" + ip, _ => new FixedWindowRateLimiterOptions
                {
                    PermitLimit = 400,
                    Window = TimeSpan.FromSeconds(10),
                    QueueLimit = 0,
                });
            });
        });
    }

    public static string ClientKey(HttpContext ctx)
    {
        // Po UseForwardedHeaders je RemoteIpAddress klient za Azure proxy.
        var ip = ctx.Connection.RemoteIpAddress;
        if (ip is null) return "local";
        if (ip.IsIPv4MappedToIPv6) ip = ip.MapToIPv4();
        return ip.ToString();
    }

    public static bool IsAllowedBrowserOrigin(HttpRequest request)
    {
        var allowed = AllowedOrigins(request.HttpContext);
        var origin = request.Headers.Origin.ToString();
        if (!string.IsNullOrWhiteSpace(origin)) return allowed.Contains(NormalizeOrigin(origin));

        var referer = request.Headers.Referer.ToString();
        if (string.IsNullOrWhiteSpace(referer)) return true;
        return allowed.Any(item => referer.StartsWith(item, StringComparison.OrdinalIgnoreCase));
    }

    private static HashSet<string> AllowedOrigins(HttpContext ctx)
    {
        var allowed = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var config = ctx.RequestServices.GetRequiredService<IConfiguration>();
        var env = ctx.RequestServices.GetRequiredService<IHostEnvironment>();

        foreach (var origin in config.GetSection("Course:AllowedOrigins").Get<string[]>() ?? [])
        {
            var normalized = NormalizeOrigin(origin);
            if (normalized.Length > 0) allowed.Add(normalized);
        }

        if (env.IsDevelopment())
        {
            foreach (var origin in LocalOrigins) allowed.Add(origin);
        }

        var self = NormalizeOrigin(ctx.Request.Scheme + "://" + ctx.Request.Host.Value);
        if (self.Length > 0) allowed.Add(self);
        return allowed;
    }

    private static string NormalizeOrigin(string? value)
    {
        if (string.IsNullOrWhiteSpace(value)) return "";
        if (!Uri.TryCreate(value.Trim(), UriKind.Absolute, out var uri)) return "";
        if (uri.Scheme is not ("http" or "https")) return "";
        return uri.GetLeftPart(UriPartial.Authority).TrimEnd('/');
    }

    public static IApplicationBuilder UseHostSecurity(this IApplicationBuilder app)
    {
        return app.Use(async (ctx, next) =>
        {
            ctx.Response.OnStarting(() =>
            {
                var headers = ctx.Response.Headers;
                headers["X-Content-Type-Options"] = "nosniff";
                headers["X-Frame-Options"] = "SAMEORIGIN";
                headers["Referrer-Policy"] = "no-referrer";
                headers["X-Permitted-Cross-Domain-Policies"] = "none";
                headers["Cross-Origin-Opener-Policy"] = "same-origin";
                if (ctx.Request.Path.StartsWithSegments("/lab"))
                {
                    headers.CacheControl = "no-store";
                    return Task.CompletedTask;
                }

                if ((HttpMethods.IsGet(ctx.Request.Method) || HttpMethods.IsHead(ctx.Request.Method)) && IsCacheableAsset(ctx.Request.Path))
                {
                    var env = ctx.RequestServices.GetRequiredService<IHostEnvironment>();
                    headers.CacheControl = env.IsDevelopment() ? "public,max-age=120" : "public,max-age=604800";
                }
                return Task.CompletedTask;
            });

            if (ctx.Request.Headers.ContainsKey("Content-Length")
                && ctx.Request.Headers.ContainsKey("Transfer-Encoding"))
            {
                ctx.Response.StatusCode = StatusCodes.Status400BadRequest;
                await ctx.Response.WriteAsJsonAsync(new { ok = false, error = "Neplatná kombinace hlaviček." });
                return;
            }

            if (ctx.WebSockets.IsWebSocketRequest && !IsAllowedBrowserOrigin(ctx.Request))
            {
                ctx.Response.StatusCode = StatusCodes.Status403Forbidden;
                await ctx.Response.WriteAsJsonAsync(new { ok = false, error = "WebSocket Origin není povolený." });
                return;
            }

            if (ctx.Request.Path.StartsWithSegments("/lab")
                && !HttpMethods.IsGet(ctx.Request.Method)
                && !HttpMethods.IsHead(ctx.Request.Method)
                && !IsAllowedBrowserOrigin(ctx.Request))
            {
                ctx.Response.StatusCode = StatusCodes.Status403Forbidden;
                await ctx.Response.WriteAsJsonAsync(new { ok = false, error = "Laboratoř přijímá požadavky jen z povoleného kurzu." });
                return;
            }

            await next();
        });
    }

    private static bool IsCacheableAsset(PathString path)
    {
        var value = path.Value ?? "";
        return value.EndsWith(".css", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".js", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".mjs", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".png", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".jpg", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".jpeg", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".svg", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".webp", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".woff", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".woff2", StringComparison.OrdinalIgnoreCase)
            || value.EndsWith(".ico", StringComparison.OrdinalIgnoreCase);
    }

    public static StaticFileOptions CachedStaticFiles() => new()
    {
        OnPrepareResponse = ctx =>
        {
            var name = ctx.File.Name;
            if (name.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
            {
                ctx.Context.Response.Headers.CacheControl = "no-cache";
                return;
            }

            var env = ctx.Context.RequestServices.GetRequiredService<IHostEnvironment>();
            ctx.Context.Response.Headers.CacheControl = env.IsDevelopment() ? "public,max-age=120" : "public,max-age=604800";
        },
    };
}
