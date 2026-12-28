#!/usr/bin/env node
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { URL } = require("url");

const ROOT = path.resolve(__dirname, "..");
const WORK = path.join(ROOT, "lab-workspace");
const PORT = Number(process.env.PORT || 8780);
const HOST = "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".map": "application/json",
  ".wasm": "application/wasm",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

const runs = new Map();
let runSeq = 1;

function send(res, status, body, headers) {
  const payload = typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    ...(headers || {}),
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 2_000_000) {
        reject(new Error("Tělo požadavku je příliš velké"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function safeRel(rel) {
  const cleaned = String(rel || "").replace(/\\/g, "/").replace(/^\/+/, "");
  if (!cleaned || cleaned.includes("\0")) return null;
  const parts = cleaned.split("/");
  if (parts.some((p) => p === ".." || p === "")) return null;
  return parts.join("/");
}

function writeProject(dir, files) {
  fs.mkdirSync(dir, { recursive: true });
  Object.keys(files || {}).forEach((rel) => {
    const safe = safeRel(rel);
    if (!safe) return;
    const full = path.join(dir, safe);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, String(files[rel] ?? ""), "utf8");
  });
}

function linkModules(dir, runtime) {
  const source = runtime === "nest" || runtime === "ts"
    ? path.join(ROOT, "nest-todo-api", "node_modules")
    : runtime === "express" || runtime === "node"
      ? path.join(ROOT, "todo-api", "node_modules")
      : null;
  if (!source || !fs.existsSync(source)) return;
  const dest = path.join(dir, "node_modules");
  if (fs.existsSync(dest)) return;
  try {
    fs.symlinkSync(source, dest, "dir");
  } catch (_) {
    // Windows bez práv na symlink: NODE_PATH pořád pomůže za běhu.
  }
}

function stripSqlComments(sql) {
  return String(sql || "")
    .replace(/--.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .trim();
}

function nodePathFor(runtime) {
  const extras = [
    path.join(ROOT, "todo-api", "node_modules"),
    path.join(ROOT, "sql-lab", "node_modules"),
    path.join(ROOT, "nest-todo-api", "node_modules"),
    path.join(ROOT, "nosql-lab", "node_modules"),
  ];
  if (runtime === "nest") extras.unshift(path.join(ROOT, "nest-todo-api", "node_modules"));
  if (runtime === "node" || runtime === "express") extras.unshift(path.join(ROOT, "todo-api", "node_modules"));
  return extras.filter((p) => fs.existsSync(p)).join(path.delimiter);
}

function killRun(id) {
  const run = runs.get(id);
  if (!run) return;
  if (run.child && !run.child.killed) {
    try {
      if (run.group && run.child.pid) process.kill(-run.child.pid, "SIGTERM");
      else run.child.kill("SIGTERM");
    } catch (_) {
      try { run.child.kill("SIGTERM"); } catch (__) {}
    }
  }
  runs.delete(id);
}

function findCsproj(dir, entry) {
  if (entry && entry.endsWith(".csproj") && fs.existsSync(path.join(dir, entry))) return entry;
  const names = fs.readdirSync(dir).filter((name) => name.endsWith(".csproj"));
  return names[0] || null;
}

function dotnetEnv(port) {
  return {
    ...process.env,
    DOTNET_CLI_TELEMETRY_OPTOUT: "1",
    DOTNET_NOLOGO: "1",
    DOTNET_SKIP_FIRST_TIME_EXPERIENCE: "1",
    ASPNETCORE_ENVIRONMENT: "Development",
    ASPNETCORE_URLS: port ? "http://127.0.0.1:" + port : process.env.ASPNETCORE_URLS,
  };
}

function runDotnet(dir, entry, timeoutMs) {
  return new Promise((resolve) => {
    const project = findCsproj(dir, entry);
    if (!project) {
      resolve({ ok: false, stderr: "Chybí soubor .csproj." });
      return;
    }
    const child = spawn("dotnet", ["run", "--project", project], {
      cwd: dir,
      env: dotnetEnv(),
    });
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolve({ ok: false, stdout, stderr: stderr + "\n[lab] Časový limit vypršel.", timedOut: true });
    }, timeoutMs);
    child.stdout.on("data", (d) => { stdout += d.toString(); });
    child.stderr.on("data", (d) => { stderr += d.toString(); });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ ok: code === 0, code, stdout, stderr });
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      const hint = err.code === "ENOENT" ? " Nainstaluj .NET SDK a zkus to znovu." : "";
      resolve({ ok: false, stdout, stderr: String(err.message || err) + hint });
    });
  });
}

async function startDotnetServer(dir, entry, port) {
  const project = findCsproj(dir, entry);
  if (!project) return { child: null, stdout: "", stderr: "Chybí soubor .csproj.", ready: false };
  const child = spawn("dotnet", ["run", "--project", project, "--urls", "http://127.0.0.1:" + port], {
    cwd: dir,
    env: dotnetEnv(port),
    detached: true,
  });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (d) => { stdout += d.toString(); });
  child.stderr.on("data", (d) => { stderr += d.toString(); });
  child.on("error", (err) => {
    stderr += String(err.message || err);
  });
  const ready = await waitForPort(port, 90000);
  return { child, stdout, stderr, ready, group: true };
}

function waitForPort(port, timeoutMs) {
  const start = Date.now();
  return new Promise((resolve) => {
    const tryOnce = () => {
      const req = http.get({ host: "127.0.0.1", port, path: "/", timeout: 400 }, (res) => {
        res.resume();
        resolve(true);
      });
      req.on("error", () => {
        if (Date.now() - start > timeoutMs) resolve(false);
        else setTimeout(tryOnce, 150);
      });
      req.on("timeout", () => {
        req.destroy();
        if (Date.now() - start > timeoutMs) resolve(false);
        else setTimeout(tryOnce, 150);
      });
    };
    tryOnce();
  });
}

function runNodeScript(dir, entry, runtime, timeoutMs) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [entry], {
      cwd: dir,
      env: {
        ...process.env,
        NODE_PATH: nodePathFor(runtime),
        PORT: "0",
      },
    });
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolve({ ok: false, stdout, stderr: stderr + "\n[lab] Časový limit vypršel.", timedOut: true });
    }, timeoutMs);
    child.stdout.on("data", (d) => { stdout += d.toString(); });
    child.stderr.on("data", (d) => { stderr += d.toString(); });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ ok: code === 0, code, stdout, stderr });
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      resolve({ ok: false, stdout, stderr: String(err.message || err) });
    });
  });
}

function compileTs(dir) {
  return new Promise((resolve) => {
    const tsc = path.join(ROOT, "nest-todo-api", "node_modules", "typescript", "lib", "tsc.js");
    if (!fs.existsSync(tsc)) {
      resolve({ ok: false, stderr: "Chybí TypeScript v nest-todo-api/node_modules. Spusť npm install v nest-todo-api." });
      return;
    }
    const tsconfigPath = path.join(dir, "tsconfig.json");
    if (!fs.existsSync(tsconfigPath)) {
      fs.writeFileSync(tsconfigPath, JSON.stringify({
        compilerOptions: {
          module: "commonjs",
          target: "ES2021",
          experimentalDecorators: true,
          emitDecoratorMetadata: true,
          esModuleInterop: true,
          outDir: "dist",
          rootDir: fs.existsSync(path.join(dir, "src")) ? "src" : ".",
          strict: false,
          skipLibCheck: true,
          moduleResolution: "node",
          types: ["node"],
          typeRoots: [path.join(ROOT, "nest-todo-api", "node_modules", "@types")],
        },
        include: fs.existsSync(path.join(dir, "src")) ? ["src"] : ["**/*.ts"],
      }, null, 2));
    }
    const child = spawn(process.execPath, [tsc, "-p", tsconfigPath, "--pretty", "false"], {
      cwd: dir,
      env: { ...process.env, NODE_PATH: nodePathFor("nest") },
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => { stdout += d.toString(); });
    child.stderr.on("data", (d) => { stderr += d.toString(); });
    child.on("close", (code) => {
      resolve({ ok: code === 0, stdout, stderr });
    });
  });
}

async function startServerProcess(dir, entry, runtime, port) {
  const child = spawn(process.execPath, [entry], {
    cwd: dir,
    env: {
      ...process.env,
      NODE_PATH: nodePathFor(runtime),
      PORT: String(port),
    },
  });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (d) => { stdout += d.toString(); });
  child.stderr.on("data", (d) => { stderr += d.toString(); });
  const ready = await waitForPort(port, 8000);
  return { child, stdout, stderr, ready };
}

function runSql(dir, files, activeFile) {
  let Database;
  try {
    Database = require(path.join(ROOT, "sql-lab", "node_modules", "better-sqlite3"));
  } catch (err) {
    return { ok: false, stderr: "Chybí better-sqlite3. Spusť npm install ve složce sql-lab." };
  }
  const dbPath = path.join(dir, "lab.db");
  if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);
  const db = new Database(dbPath);
  db.pragma("foreign_keys = ON");
  const names = Object.keys(files).filter((n) => n.endsWith(".sql")).sort();
  const setup = names.filter((n) => /schema|seed|init/i.test(n));
  const queryName = (activeFile && files[activeFile] != null && activeFile.endsWith(".sql"))
    ? activeFile
    : names.find((n) => !setup.includes(n)) || names[names.length - 1];
  try {
    setup.forEach((n) => {
      if (n !== queryName) db.exec(String(files[n] || ""));
    });
    const sql = String(files[queryName] || "");
    const statements = sql
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
    const results = [];
    statements.forEach((stmt) => {
      const bare = stripSqlComments(stmt);
      if (!bare) return;
      const isSelect = /^(select|with|pragma|explain)\b/i.test(bare);
      if (isSelect) {
        const rows = db.prepare(bare).all();
        results.push({ sql: bare, rows });
      } else {
        const info = db.prepare(bare).run();
        results.push({ sql: bare, changes: info.changes, lastInsertRowid: Number(info.lastInsertRowid) });
      }
    });
    db.close();
    return { ok: true, queryFile: queryName, results };
  } catch (err) {
    try { db.close(); } catch (_) {}
    return { ok: false, stderr: String(err.message || err), queryFile: queryName };
  }
}

async function handleRun(req, res) {
  let payload;
  try {
    payload = JSON.parse(await readBody(req) || "{}");
  } catch (err) {
    send(res, 400, { ok: false, error: "Neplatný JSON" });
    return;
  }
  const runtime = String(payload.runtime || "node");
  const files = payload.files && typeof payload.files === "object" ? payload.files : {};
  const entry = safeRel(payload.entry || "index.js") || "index.js";
  const id = "run-" + (runSeq++);
  const dir = path.join(WORK, id);
  fs.mkdirSync(WORK, { recursive: true });
  writeProject(dir, files);
  linkModules(dir, runtime);

  if (runtime === "sql") {
    const result = runSql(dir, files, payload.activeFile);
    send(res, 200, result);
    return;
  }

  if (runtime === "dotnet") {
    const result = await runDotnet(dir, entry, 90000);
    send(res, 200, result);
    return;
  }

  if (runtime === "ts" || runtime === "nest") {
    const compiled = await compileTs(dir);
    if (!compiled.ok) {
      send(res, 200, { ok: false, stdout: compiled.stdout, stderr: compiled.stderr || compiled.stdout });
      return;
    }
  }

  const resolvedEntry = runtime === "ts" || runtime === "nest"
    ? (entry.endsWith(".ts")
      ? path.join("dist", entry.replace(/^src\//, "").replace(/\.ts$/, ".js"))
      : entry)
    : entry;

  const entryPath = path.join(dir, resolvedEntry);
  if (runtime !== "aspnet" && !fs.existsSync(entryPath)) {
    send(res, 200, {
      ok: false,
      stderr: "Vstupní soubor neexistuje: " + resolvedEntry,
    });
    return;
  }

  const wantsServer = runtime === "express" || runtime === "nest" || runtime === "aspnet" || Boolean(payload.server);
  if (wantsServer) {
    const port = 4100 + (runSeq % 80);
    killRun(payload.replaceId);
    const started = runtime === "aspnet"
      ? await startDotnetServer(dir, entry, port)
      : await startServerProcess(dir, resolvedEntry, runtime, port);
    if (!started.ready) {
      try {
        if (started.group && started.child && started.child.pid) process.kill(-started.child.pid, "SIGKILL");
        else if (started.child) started.child.kill("SIGKILL");
      } catch (_) {}
      send(res, 200, {
        ok: false,
        stdout: started.stdout,
        stderr: (started.stderr || "") + "\n[lab] Server se nespustil.",
      });
      return;
    }
    runs.set(id, { child: started.child, port, dir, group: Boolean(started.group) });
    send(res, 200, {
      ok: true,
      runId: id,
      port,
      url: "http://127.0.0.1:" + port,
      stdout: started.stdout,
      stderr: started.stderr,
    });
    return;
  }

  const result = await runNodeScript(dir, resolvedEntry, runtime, 5000);
  send(res, 200, result);
}

async function handleProxy(req, res, runId, restPath) {
  const run = runs.get(runId);
  if (!run) {
    send(res, 404, { ok: false, error: "Běh serveru už neexistuje. Spusť kód znovu." });
    return;
  }
  const body = req.method === "GET" || req.method === "HEAD" ? null : await readBody(req);
  const headers = { ...req.headers, host: "127.0.0.1:" + run.port };
  delete headers["accept-encoding"];
  const proxyReq = http.request({
    host: "127.0.0.1",
    port: run.port,
    path: restPath || "/",
    method: req.method,
    headers,
  }, (proxyRes) => {
    const outHeaders = { ...proxyRes.headers, "Access-Control-Allow-Origin": "*" };
    res.writeHead(proxyRes.statusCode || 500, outHeaders);
    proxyRes.pipe(res);
  });
  proxyReq.on("error", (err) => {
    send(res, 502, { ok: false, error: String(err.message || err) });
  });
  if (body) proxyReq.write(body);
  proxyReq.end();
}

function serveStatic(req, res, urlPath) {
  let rel = decodeURIComponent(urlPath.split("?")[0]);
  if (rel === "/") rel = "/index.html";
  const full = path.normalize(path.join(ROOT, rel));
  if (!full.startsWith(ROOT)) {
    send(res, 403, "Zakázáno");
    return;
  }
  fs.stat(full, (err, stat) => {
    if (err || !stat.isFile()) {
      send(res, 404, "Nenalezeno");
      return;
    }
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    fs.createReadStream(full).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "OPTIONS") {
      send(res, 204, "");
      return;
    }
    const url = new URL(req.url, "http://" + HOST + ":" + PORT);
    if (url.pathname === "/lab/health") {
      send(res, 200, {
        ok: true,
        node: process.version,
        work: "lab-workspace",
        runtimes: ["web", "react", "ts", "sql", "node", "express", "nest", "dotnet", "aspnet"],
      }, { "Content-Type": "application/json; charset=utf-8" });
      return;
    }
    if (url.pathname === "/lab/run" && req.method === "POST") {
      await handleRun(req, res);
      return;
    }
    if (url.pathname === "/lab/stop" && req.method === "POST") {
      const payload = JSON.parse(await readBody(req) || "{}");
      if (payload.runId) killRun(payload.runId);
      send(res, 200, { ok: true }, { "Content-Type": "application/json; charset=utf-8" });
      return;
    }
    const proxyMatch = url.pathname.match(/^\/lab\/proxy\/([^/]+)(\/.*)?$/);
    if (proxyMatch) {
      await handleProxy(req, res, proxyMatch[1], (proxyMatch[2] || "/") + url.search);
      return;
    }
    serveStatic(req, res, url.pathname);
  } catch (err) {
    send(res, 500, { ok: false, error: String(err.message || err) }, { "Content-Type": "application/json; charset=utf-8" });
  }
});

process.on("SIGINT", () => {
  runs.forEach((_, id) => killRun(id));
  process.exit(0);
});
process.on("SIGTERM", () => {
  runs.forEach((_, id) => killRun(id));
  process.exit(0);
});

server.listen(PORT, HOST, () => {
  console.log("Kurz běží na http://" + HOST + ":" + PORT);
  console.log("Laboratoř: http://" + HOST + ":" + PORT + "/lab.html");
});
