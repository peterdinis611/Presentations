const http = require("http");

const PORT = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, uptime: process.uptime() }));
    return;
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ zprava: "DevOps lab bezi", health: "/health" }));
});

server.listen(PORT, () => {
  const dbHost = process.env.DB_HOST || "(neni nastaveny)";
  console.log("DevOps lab posloucha na portu " + PORT + ", DB_HOST=" + dbHost);
});
