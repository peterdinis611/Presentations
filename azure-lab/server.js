require("dotenv").config({ quiet: true });
const express = require("express");
const azure = require("./azure");

const PORT = Number(process.env.PORT || 3000);
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    zprava: "Azure lab běží",
    cloud: "azure",
    ...azure.getStatus(),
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
  const status = azure.getStatus();
  res.json({
    ok: true,
    cloud: "azure",
    region: status.region,
    uptime: process.uptime(),
    configured: status.configured,
  });
});

app.get("/identity", async (req, res) => {
  try {
    const identity = await azure.checkIdentity();
    res.json({ ok: true, identity });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Pro ověření Entra ID se lokálně přihlas přes `az login`, v Container Apps zapni Managed Identity.",
    });
  }
});

app.get("/files", async (req, res) => {
  try {
    const prefix = typeof req.query.prefix === "string" ? req.query.prefix : "";
    const result = await azure.listBlobs(prefix);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Nastav AZURE_STORAGE_ACCOUNT_URL a přiřaď identitě roli Storage Blob Data Contributor (bez AccountKey v gitu).",
    });
  }
});

app.post("/files", async (req, res) => {
  const name = String(req.body?.name || req.body?.key || "").trim();
  const content = typeof req.body?.content === "string" ? req.body.content : "";
  if (!name) {
    return res.status(400).json({ ok: false, chyba: "Pole name je povinné." });
  }

  try {
    const result = await azure.uploadBlob(name, content);
    res.status(201).json({ ok: true, ...result });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Nastav AZURE_STORAGE_ACCOUNT_URL a ověř RBAC oprávnění na kontejner blobů.",
    });
  }
});

app.get("/db/ping", async (req, res) => {
  try {
    const result = await azure.pingDatabase();
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(err.statusCode || 503).json({
      ok: false,
      chyba: err.message,
      napoveda: "Nastav DB_HOST a AZURE_KEY_VAULT_URL (Key Vault) nebo lokálně DB_PASSWORD v .env.",
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log("Azure lab poslouchá na portu " + PORT + ", region " + azure.REGION);
  });
}

module.exports = { app };
