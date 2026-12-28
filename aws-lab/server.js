require("dotenv").config({ quiet: true });
const express = require("express");
const aws = require("./aws");

const PORT = Number(process.env.PORT || 3000);
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    zprava: "AWS lab běží",
    cloud: "aws",
    ...aws.getStatus(),
    routy: [
      "GET /health",
      "GET /identity",
      "GET /files",
      "POST /files",
      "GET /db/ping",
    ],
  });
});

app.get("/health", (req, res) => {
  const status = aws.getStatus();
  res.json({
    ok: true,
    cloud: "aws",
    region: status.region,
    uptime: process.uptime(),
    configured: status.configured,
  });
});

app.get("/identity", async (req, res) => {
  try {
    const identity = await aws.getCallerIdentity();
    res.json({ ok: true, identity });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Pro volání AWS STS přihlas AWS CLI (aws configure / AWS_PROFILE) nebo spusť kontejner s IAM task rolí.",
    });
  }
});

app.get("/files", async (req, res) => {
  try {
    const prefix = typeof req.query.prefix === "string" ? req.query.prefix : "";
    const result = await aws.listObjects(prefix);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Nastav S3_BUCKET a přihlas AWS CLI nebo přiřaď službě IAM roli s právem číst bucket.",
    });
  }
});

app.post("/files", async (req, res) => {
  const key = String(req.body?.key || "").trim();
  const content = typeof req.body?.content === "string" ? req.body.content : "";
  if (!key) {
    return res.status(400).json({ ok: false, chyba: "Pole key je povinné." });
  }

  try {
    const result = await aws.uploadObject(key, content);
    res.status(201).json({ ok: true, ...result });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Nastav S3_BUCKET a ověř, že IAM role má s3:PutObject na cílový bucket.",
    });
  }
});

app.get("/db/ping", async (req, res) => {
  try {
    const result = await aws.pingDatabase();
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Nastav DB_HOST a DB_SECRET_NAME (Secrets Manager) nebo lokálně DB_PASSWORD v .env.",
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log("AWS lab poslouchá na portu " + PORT + ", region " + aws.REGION);
  });
}

module.exports = { app };
