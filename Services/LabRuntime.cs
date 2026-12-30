using System.Collections.Concurrent;
using System.Diagnostics;
using System.Net;
using System.Net.Sockets;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.Data.Sqlite;

namespace Kurz.Services;

public sealed class LabRuntime : IDisposable
{
    private readonly string _root;
    private readonly string _work;
    private readonly ConcurrentDictionary<string, LabRun> _runs = new();
    private readonly object _runGate = new();
    private int _runSeq;
    private const int MaxConcurrentServers = 4;

    public LabRuntime(IHostEnvironment env)
    {
        _root = env.ContentRootPath;
        _work = Path.Combine(_root, "lab-workspace");
    }

    public object Health(bool serverRun = true) => new
    {
        ok = true,
        runtime = "blazor",
        work = "lab-workspace",
        serverRun,
        runtimes = new[] { "web", "react", "ts", "sql", "node", "express", "nest", "dotnet", "aspnet" },
    };

    public async Task<object> RunAsync(JsonElement payload, CancellationToken ct)
    {
        var runtime = payload.TryGetProperty("runtime", out var runtimeEl) ? runtimeEl.GetString() ?? "node" : "node";
        var files = ReadFiles(payload);
        var entry = SafeRel(payload.TryGetProperty("entry", out var entryEl) ? entryEl.GetString() : null) ?? "index.js";
        var activeFile = payload.TryGetProperty("activeFile", out var activeEl) ? activeEl.GetString() : null;
        var replaceId = payload.TryGetProperty("replaceId", out var replaceEl) ? replaceEl.GetString() : null;
        var wantsServerFlag = payload.TryGetProperty("server", out var serverEl) && serverEl.ValueKind == JsonValueKind.True;

        SweepDeadRuns();
        var id = "run-" + Convert.ToHexString(RandomNumberGenerator.GetBytes(16)).ToLowerInvariant();
        var dir = Path.Combine(_work, id);
        Directory.CreateDirectory(_work);
        if (Directory.Exists(dir)) Directory.Delete(dir, recursive: true);
        WriteProject(dir, files);
        LinkModules(dir, runtime);

        if (runtime == "sql")
        {
            return RunSql(dir, files, activeFile);
        }

        if (runtime == "dotnet")
        {
            return await RunDotnetAsync(dir, entry, 90_000, ct);
        }

        if (runtime is "ts" or "nest")
        {
            var compiled = await CompileTsAsync(dir, ct);
            if (!compiled.Ok)
            {
                return new { ok = false, stdout = compiled.Stdout, stderr = string.IsNullOrWhiteSpace(compiled.Stderr) ? compiled.Stdout : compiled.Stderr };
            }
        }

        var resolvedEntry = runtime is "ts" or "nest"
            ? (entry.EndsWith(".ts", StringComparison.OrdinalIgnoreCase)
                ? Path.Combine("dist", entry.Replace("src/", "", StringComparison.Ordinal).Replace(".ts", ".js", StringComparison.Ordinal))
                : entry)
            : entry;

        var entryPath = Path.Combine(dir, resolvedEntry);
        if (runtime != "aspnet" && !File.Exists(entryPath))
        {
            return new { ok = false, stderr = "Vstupní soubor neexistuje: " + resolvedEntry };
        }

        var wantsServer = runtime is "express" or "nest" or "aspnet" || wantsServerFlag;
        if (wantsServer)
        {
            KillRun(replaceId);
            int port;
            lock (_runGate)
            {
                if (_runs.Count >= MaxConcurrentServers)
                {
                    return new { ok = false, stderr = "Najednou mohou běžet nejvýš " + MaxConcurrentServers + " servery. Zastav některý a spusť znovu." };
                }
                try
                {
                    port = AllocatePort();
                }
                catch (InvalidOperationException err)
                {
                    return new { ok = false, stderr = err.Message };
                }
            }
            var started = runtime == "aspnet"
                ? await StartDotnetServerAsync(dir, entry, port, ct)
                : await StartNodeServerAsync(dir, resolvedEntry, runtime, port, ct);

            if (!started.Ready)
            {
                KillProcess(started.Child);
                return new
                {
                    ok = false,
                    stdout = started.Stdout,
                    stderr = (started.Stderr ?? "") + "\n[lab] Server se nespustil.",
                };
            }

            _runs[id] = new LabRun(started.Child!, port, dir);
            return new
            {
                ok = true,
                runId = id,
                port,
                url = "http://127.0.0.1:" + port,
                stdout = started.Stdout,
                stderr = started.Stderr,
            };
        }

        return await RunNodeScriptAsync(dir, resolvedEntry, runtime, 5_000, ct);
    }

    public void Stop(string? runId)
    {
        if (IsRunId(runId)) KillRun(runId);
    }

    public async Task ProxyAsync(HttpContext ctx, string runId, string? restPath)
    {
        if (!IsRunId(runId) || !_runs.TryGetValue(runId, out var run))
        {
            ctx.Response.StatusCode = StatusCodes.Status404NotFound;
            await ctx.Response.WriteAsJsonAsync(new { ok = false, error = "Běh serveru už neexistuje. Spusť kód znovu." });
            return;
        }

        if (!TryProxyPath(restPath, out var path))
        {
            ctx.Response.StatusCode = StatusCodes.Status400BadRequest;
            await ctx.Response.WriteAsJsonAsync(new { ok = false, error = "Neplatná cesta proxy." });
            return;
        }
        if (ctx.Request.QueryString.HasValue) path += ctx.Request.QueryString.Value;

        using var request = new HttpRequestMessage(new HttpMethod(ctx.Request.Method), "http://127.0.0.1:" + run.Port + path);
        if (ctx.Request.ContentLength > 0)
        {
            request.Content = new StreamContent(ctx.Request.Body);
            if (!string.IsNullOrWhiteSpace(ctx.Request.ContentType))
            {
                request.Content.Headers.TryAddWithoutValidation("Content-Type", ctx.Request.ContentType);
            }
        }

        using var handler = new HttpClientHandler { AllowAutoRedirect = false };
        using var client = new HttpClient(handler) { Timeout = TimeSpan.FromSeconds(30) };
        try
        {
            using var response = await client.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ctx.RequestAborted);
            ctx.Response.StatusCode = (int)response.StatusCode;
            CopySafeHeader(ctx, "Content-Type", response.Content.Headers.ContentType?.ToString());
            CopySafeHeader(ctx, "Cache-Control", "no-store");
            await response.Content.CopyToAsync(ctx.Response.Body, ctx.RequestAborted);
        }
        catch (Exception err)
        {
            ctx.Response.StatusCode = StatusCodes.Status502BadGateway;
            await ctx.Response.WriteAsJsonAsync(new { ok = false, error = err.Message });
        }
    }

    public void Dispose()
    {
        foreach (var id in _runs.Keys.ToArray()) KillRun(id);
    }

    private static Dictionary<string, string> ReadFiles(JsonElement payload)
    {
        var files = new Dictionary<string, string>(StringComparer.Ordinal);
        if (!payload.TryGetProperty("files", out var filesEl) || filesEl.ValueKind != JsonValueKind.Object) return files;
        var total = 0;
        foreach (var prop in filesEl.EnumerateObject())
        {
            if (files.Count >= 80) break;
            var content = prop.Value.ValueKind == JsonValueKind.String ? prop.Value.GetString() ?? "" : prop.Value.ToString();
            if (content.Length > 200_000) content = content[..200_000];
            total += content.Length;
            if (total > 1_500_000) break;
            files[prop.Name] = content;
        }
        return files;
    }

    private static string? SafeRel(string? rel)
    {
        var cleaned = (rel ?? "").Replace('\\', '/').TrimStart('/').Normalize(NormalizationForm.FormC);
        if (string.IsNullOrWhiteSpace(cleaned) || cleaned.Contains('\0') || cleaned.Length > 180) return null;
        if (cleaned.Any(char.IsControl)) return null;
        var parts = cleaned.Split('/');
        if (parts.Any(p => p is ".." or "" or ".")) return null;
        if (parts.Any(p => p.Equals("__proto__", StringComparison.OrdinalIgnoreCase)
            || p.Equals("constructor", StringComparison.OrdinalIgnoreCase)
            || p.Equals("prototype", StringComparison.OrdinalIgnoreCase))) return null;
        return string.Join('/', parts);
    }

    private static void WriteProject(string dir, Dictionary<string, string> files)
    {
        Directory.CreateDirectory(dir);
        foreach (var (rel, content) in files)
        {
            var safe = SafeRel(rel);
            if (safe is null) continue;
            var full = Path.Combine(dir, safe);
            Directory.CreateDirectory(Path.GetDirectoryName(full)!);
            File.WriteAllText(full, content ?? "", new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
        }
    }

    private void LinkModules(string dir, string runtime)
    {
        var source = runtime is "nest" or "ts"
            ? Path.Combine(_root, "nest-todo-api", "node_modules")
            : runtime is "express" or "node"
                ? Path.Combine(_root, "todo-api", "node_modules")
                : null;
        if (source is null || !Directory.Exists(source)) return;
        var dest = Path.Combine(dir, "node_modules");
        if (Directory.Exists(dest) || File.Exists(dest)) return;
        try { Directory.CreateSymbolicLink(dest, source); }
        catch { /* NODE_PATH pořád pomůže za běhu. */ }
    }

    private string NodePathFor(string runtime)
    {
        var extras = new List<string>
        {
            Path.Combine(_root, "todo-api", "node_modules"),
            Path.Combine(_root, "sql-lab", "node_modules"),
            Path.Combine(_root, "nest-todo-api", "node_modules"),
            Path.Combine(_root, "nosql-lab", "node_modules"),
        };
        if (runtime == "nest") extras.Insert(0, Path.Combine(_root, "nest-todo-api", "node_modules"));
        if (runtime is "node" or "express") extras.Insert(0, Path.Combine(_root, "todo-api", "node_modules"));
        return string.Join(Path.PathSeparator, extras.Where(Directory.Exists));
    }

    private object RunSql(string dir, Dictionary<string, string> files, string? activeFile)
    {
        var dbPath = Path.Combine(dir, "lab.db");
        if (File.Exists(dbPath)) File.Delete(dbPath);

        var names = files.Keys.Where(n => n.EndsWith(".sql", StringComparison.OrdinalIgnoreCase)).OrderBy(n => n, StringComparer.Ordinal).ToList();
        var setup = names.Where(n => Regex.IsMatch(n, "schema|seed|init", RegexOptions.IgnoreCase, TimeSpan.FromMilliseconds(250))).ToList();
        var queryName = activeFile is not null && files.ContainsKey(activeFile) && activeFile.EndsWith(".sql", StringComparison.OrdinalIgnoreCase)
            ? activeFile
            : names.FirstOrDefault(n => !setup.Contains(n)) ?? names.LastOrDefault();

        try
        {
            using var conn = new SqliteConnection("Data Source=" + dbPath);
            conn.Open();
            using (var pragma = conn.CreateCommand())
            {
                pragma.CommandText = "PRAGMA foreign_keys = ON; PRAGMA trusted_schema = OFF;";
                pragma.ExecuteNonQuery();
            }

            foreach (var name in setup)
            {
                if (name == queryName) continue;
                using var setupCmd = conn.CreateCommand();
                setupCmd.CommandText = files[name] ?? "";
                setupCmd.ExecuteNonQuery();
            }

            var sql = queryName is null ? "" : files[queryName] ?? "";
            var results = new List<object>();
            foreach (var stmt in sql.Split(';').Select(s => s.Trim()).Where(s => s.Length > 0))
            {
                var bare = StripSqlComments(stmt);
                if (string.IsNullOrWhiteSpace(bare)) continue;
                if (IsBlockedSql(bare))
                {
                    return new { ok = false, stderr = "Tento SQL příkaz laboratoř nespouští.", queryFile = queryName };
                }
                using var cmd = conn.CreateCommand();
                cmd.CommandText = bare;
                if (Regex.IsMatch(bare, @"^(select|with|pragma|explain)\b", RegexOptions.IgnoreCase, TimeSpan.FromMilliseconds(250)))
                {
                    using var reader = cmd.ExecuteReader();
                    var rows = new List<Dictionary<string, object?>>();
                    while (reader.Read())
                    {
                        var row = new Dictionary<string, object?>(StringComparer.Ordinal);
                        for (var i = 0; i < reader.FieldCount; i++)
                        {
                            row[reader.GetName(i)] = reader.IsDBNull(i) ? null : reader.GetValue(i);
                        }
                        rows.Add(row);
                    }
                    results.Add(new { sql = bare, rows });
                }
                else
                {
                    var changes = cmd.ExecuteNonQuery();
                    results.Add(new { sql = bare, changes, lastInsertRowid = 0 });
                }
            }

            return new { ok = true, queryFile = queryName, results };
        }
        catch (Exception err)
        {
            return new { ok = false, stderr = err.Message, queryFile = queryName };
        }
    }

    private static string StripSqlComments(string sql) =>
        Regex.Replace(
            Regex.Replace(sql ?? "", @"--.*$", "", RegexOptions.Multiline, TimeSpan.FromMilliseconds(250)),
            @"/\*[\s\S]*?\*/",
            "",
            RegexOptions.None,
            TimeSpan.FromMilliseconds(250)).Trim();

    private async Task<object> RunDotnetAsync(string dir, string entry, int timeoutMs, CancellationToken ct)
    {
        var project = FindCsproj(dir, entry);
        if (project is null) return new { ok = false, stderr = "Chybí soubor .csproj." };
        return await RunProcessAsync("dotnet", ["run", "--project", project], dir, DotnetEnv(null), timeoutMs, ct);
    }

    private async Task<ProcessResult> CompileTsAsync(string dir, CancellationToken ct)
    {
        var tsc = Path.Combine(_root, "nest-todo-api", "node_modules", "typescript", "lib", "tsc.js");
        if (!File.Exists(tsc))
        {
            return new ProcessResult(false, "", "Chybí TypeScript v nest-todo-api/node_modules. Spusť npm install v nest-todo-api.");
        }

        var tsconfigPath = Path.Combine(dir, "tsconfig.json");
        if (!File.Exists(tsconfigPath))
        {
            var hasSrc = Directory.Exists(Path.Combine(dir, "src"));
            var config = new
            {
                compilerOptions = new
                {
                    module = "commonjs",
                    target = "ES2021",
                    experimentalDecorators = true,
                    emitDecoratorMetadata = true,
                    esModuleInterop = true,
                    outDir = "dist",
                    rootDir = hasSrc ? "src" : ".",
                    strict = false,
                    skipLibCheck = true,
                    moduleResolution = "node",
                    types = new[] { "node" },
                    typeRoots = new[] { Path.Combine(_root, "nest-todo-api", "node_modules", "@types") },
                },
                include = hasSrc ? new[] { "src" } : new[] { "**/*.ts" },
            };
            await File.WriteAllTextAsync(tsconfigPath, JsonSerializer.Serialize(config, new JsonSerializerOptions { WriteIndented = true }), ct);
        }

        var result = await RunProcessAsync("node", [tsc, "-p", tsconfigPath, "--pretty", "false"], dir, NodeEnv("nest"), 30_000, ct);
        return new ProcessResult(result.Ok, result.Stdout, result.Stderr);
    }

    private async Task<RunOutput> RunNodeScriptAsync(string dir, string entry, string runtime, int timeoutMs, CancellationToken ct)
    {
        var result = await RunProcessAsync("node", [entry], dir, NodeEnv(runtime, port: "0"), timeoutMs, ct);
        return result;
    }

    private async Task<StartedServer> StartNodeServerAsync(string dir, string entry, string runtime, int port, CancellationToken ct)
    {
        var started = StartProcess("node", [entry], dir, NodeEnv(runtime, port: port.ToString()), redirect: true);
        var ready = await WaitForPortAsync(port, 8_000, ct);
        return new StartedServer(started.Process, started.Stdout.ToString(), started.Stderr.ToString(), ready);
    }

    private async Task<StartedServer> StartDotnetServerAsync(string dir, string entry, int port, CancellationToken ct)
    {
        var project = FindCsproj(dir, entry);
        if (project is null) return new StartedServer(null, "", "Chybí soubor .csproj.", false);
        var started = StartProcess("dotnet", ["run", "--project", project, "--urls", "http://127.0.0.1:" + port], dir, DotnetEnv(port), redirect: true);
        var ready = await WaitForPortAsync(port, 90_000, ct);
        return new StartedServer(started.Process, started.Stdout.ToString(), started.Stderr.ToString(), ready);
    }

    private Dictionary<string, string?> NodeEnv(string runtime, string? port = null)
    {
        var env = CopyEnv();
        env["NODE_PATH"] = NodePathFor(runtime);
        if (port is not null) env["PORT"] = port;
        return env;
    }

    private static Dictionary<string, string?> DotnetEnv(int? port)
    {
        var env = CopyEnv();
        env["DOTNET_CLI_TELEMETRY_OPTOUT"] = "1";
        env["DOTNET_NOLOGO"] = "1";
        env["DOTNET_SKIP_FIRST_TIME_EXPERIENCE"] = "1";
        env["ASPNETCORE_ENVIRONMENT"] = "Development";
        if (port is not null) env["ASPNETCORE_URLS"] = "http://127.0.0.1:" + port;
        return env;
    }

    private static Dictionary<string, string?> CopyEnv()
    {
        var env = new Dictionary<string, string?>(StringComparer.Ordinal);
        foreach (System.Collections.DictionaryEntry item in Environment.GetEnvironmentVariables())
        {
            env[(string)item.Key] = item.Value?.ToString();
        }
        return env;
    }

    private static string? FindCsproj(string dir, string entry)
    {
        if (entry.EndsWith(".csproj", StringComparison.OrdinalIgnoreCase) && File.Exists(Path.Combine(dir, entry))) return entry;
        return Directory.GetFiles(dir, "*.csproj").Select(Path.GetFileName).FirstOrDefault();
    }

    private async Task<RunOutput> RunProcessAsync(string file, IEnumerable<string> args, string cwd, Dictionary<string, string?> env, int timeoutMs, CancellationToken ct)
    {
        var started = StartProcess(file, args, cwd, env, redirect: true);
        if (started.Process is null)
        {
            return new RunOutput(false, started.Stdout.ToString(), started.Stderr.ToString());
        }

        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(ct);
        timeout.CancelAfter(timeoutMs);
        try
        {
            await started.Process.WaitForExitAsync(timeout.Token);
            return new RunOutput(started.Process.ExitCode == 0, started.Stdout.ToString(), started.Stderr.ToString(), started.Process.ExitCode);
        }
        catch (OperationCanceledException)
        {
            KillProcess(started.Process);
            return new RunOutput(false, started.Stdout.ToString(), started.Stderr + "\n[lab] Časový limit vypršel.", TimedOut: true);
        }
    }

    private StartedCapture StartProcess(string file, IEnumerable<string> args, string cwd, Dictionary<string, string?> env, bool redirect)
    {
        var stdout = new StringBuilder();
        var stderr = new StringBuilder();
        var psi = new ProcessStartInfo
        {
            FileName = file,
            WorkingDirectory = cwd,
            RedirectStandardOutput = redirect,
            RedirectStandardError = redirect,
            UseShellExecute = false,
        };
        foreach (var arg in args) psi.ArgumentList.Add(arg);
        foreach (var (key, value) in env)
        {
            if (value is null) psi.Environment.Remove(key);
            else psi.Environment[key] = value;
        }

        try
        {
            var process = new Process { StartInfo = psi, EnableRaisingEvents = true };
            if (redirect)
            {
                process.OutputDataReceived += (_, e) => { if (e.Data is not null) stdout.AppendLine(e.Data); };
                process.ErrorDataReceived += (_, e) => { if (e.Data is not null) stderr.AppendLine(e.Data); };
            }
            process.Start();
            if (redirect)
            {
                process.BeginOutputReadLine();
                process.BeginErrorReadLine();
            }
            return new StartedCapture(process, stdout, stderr);
        }
        catch (Exception err)
        {
            var hint = err is System.ComponentModel.Win32Exception && file == "dotnet"
                ? " Nainstaluj .NET SDK a zkus to znovu."
                : "";
            stderr.Append(err.Message + hint);
            return new StartedCapture(null, stdout, stderr);
        }
    }

    private static async Task<bool> WaitForPortAsync(int port, int timeoutMs, CancellationToken ct)
    {
        var start = DateTime.UtcNow;
        while ((DateTime.UtcNow - start).TotalMilliseconds < timeoutMs)
        {
            ct.ThrowIfCancellationRequested();
            try
            {
                using var client = new TcpClient();
                await client.ConnectAsync(IPAddress.Loopback, port, ct);
                return true;
            }
            catch
            {
                await Task.Delay(150, ct);
            }
        }
        return false;
    }

    private void KillRun(string? id)
    {
        if (string.IsNullOrWhiteSpace(id) || !_runs.TryRemove(id, out var run)) return;
        KillProcess(run.Child);
        TryDeleteDir(run.Dir);
    }

    private void SweepDeadRuns()
    {
        foreach (var pair in _runs)
        {
            try
            {
                if (pair.Value.Child.HasExited) KillRun(pair.Key);
            }
            catch
            {
                KillRun(pair.Key);
            }
        }
    }

    private int AllocatePort()
    {
        var start = Interlocked.Increment(ref _runSeq);
        for (var i = 0; i < 80; i++)
        {
            var port = 4100 + ((start + i) % 80);
            if (_runs.Values.Any(run => run.Port == port)) continue;
            try
            {
                var listener = new TcpListener(IPAddress.Loopback, port);
                listener.Start();
                listener.Stop();
                return port;
            }
            catch (SocketException)
            {
                /* port je obsazený */
            }
        }
        throw new InvalidOperationException("Laboratoř nenašla volný port.");
    }

    private static bool IsRunId(string? runId) =>
        !string.IsNullOrWhiteSpace(runId)
        && runId.Length == 36
        && runId.StartsWith("run-", StringComparison.Ordinal)
        && runId.AsSpan(4).ToString().All(Uri.IsHexDigit);

    private static bool TryProxyPath(string? restPath, out string path)
    {
        path = "/";
        if (string.IsNullOrWhiteSpace(restPath)) return true;
        var cleaned = restPath.Replace('\\', '/');
        if (cleaned.Contains("..", StringComparison.Ordinal) || cleaned.Contains('\0') || cleaned.Contains("://", StringComparison.Ordinal))
        {
            return false;
        }
        path = "/" + cleaned.TrimStart('/');
        return true;
    }

    private static bool IsBlockedSql(string sql) =>
        Regex.IsMatch(sql, @"\b(attach|detach|load_extension)\b", RegexOptions.IgnoreCase, TimeSpan.FromMilliseconds(250));

    private static void CopySafeHeader(HttpContext ctx, string name, string? value)
    {
        if (!string.IsNullOrWhiteSpace(value)) ctx.Response.Headers[name] = value;
    }

    private static void TryDeleteDir(string dir)
    {
        try
        {
            if (Directory.Exists(dir)) Directory.Delete(dir, recursive: true);
        }
        catch
        {
            /* složka může být ještě zamčená procesem */
        }
    }

    private static void KillProcess(Process? process)
    {
        if (process is null) return;
        try
        {
            if (!process.HasExited) process.Kill(entireProcessTree: true);
        }
        catch { /* proces už skončil */ }
    }

    private sealed record LabRun(Process Child, int Port, string Dir);
    private sealed record StartedCapture(Process? Process, StringBuilder Stdout, StringBuilder Stderr);
    private sealed record StartedServer(Process? Child, string Stdout, string Stderr, bool Ready);
    private sealed record ProcessResult(bool Ok, string Stdout, string Stderr);
    private sealed record RunOutput(bool Ok, string Stdout, string Stderr, int? Code = null, bool TimedOut = false);
}
