const http = require("http");

const PORT = Number(process.env.PORT || 3000);
const REGION = process.env.AWS_REGION || "eu-central-1";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, region: REGION, uptime: process.uptime() }));
    return;
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ zprava: "AWS lab bezi", health: "/health" }));
});

server.listen(PORT, () => {
  console.log("AWS lab posloucha na portu " + PORT + ", region " + REGION);
});
