const { DefaultAzureCredential } = require("@azure/identity");
const { SecretClient } = require("@azure/keyvault-secrets");
const { BlobServiceClient } = require("@azure/storage-blob");
const { Pool } = require("pg");

const REGION = process.env.AZURE_REGION || "westeurope";
const KEY_VAULT_URL = process.env.AZURE_KEY_VAULT_URL || "";
const DB_SECRET_NAME = process.env.AZURE_DB_SECRET_NAME || "db-password";
const STORAGE_ACCOUNT_URL = process.env.AZURE_STORAGE_ACCOUNT_URL || "";
const STORAGE_CONTAINER = process.env.AZURE_STORAGE_CONTAINER || "uploads";

// V Container Apps bere Managed Identity, lokálně přihlášení z `az login`.
const credential = new DefaultAzureCredential();

const PACKAGES = [
  "@azure/identity",
  "@azure/keyvault-secrets",
  "@azure/storage-blob",
  "pg",
  "express",
  "dotenv",
];

function getStatus() {
  return {
    region: REGION,
    configured: {
      keyVault: Boolean(KEY_VAULT_URL),
      storage: Boolean(STORAGE_ACCOUNT_URL),
      database: Boolean(process.env.DB_HOST),
    },
    packages: PACKAGES,
  };
}

function getSecretClient() {
  if (!KEY_VAULT_URL) {
    const err = new Error(
      "Nastav AZURE_KEY_VAULT_URL (např. https://kv-todo-lab.vault.azure.net)."
    );
    err.statusCode = 503;
    throw err;
  }
  return new SecretClient(KEY_VAULT_URL, credential);
}

function getBlobServiceClient() {
  if (!STORAGE_ACCOUNT_URL) {
    const err = new Error(
      "Nastav AZURE_STORAGE_ACCOUNT_URL (např. https://todolabstorage.blob.core.windows.net)."
    );
    err.statusCode = 503;
    throw err;
  }
  return new BlobServiceClient(STORAGE_ACCOUNT_URL, credential);
}

async function checkIdentity() {
  const token = await credential.getToken("https://management.azure.com/.default");
  if (!token) {
    const err = new Error("Nepodařilo se získat token přes DefaultAzureCredential.");
    err.statusCode = 503;
    throw err;
  }
  return {
    provider: "DefaultAzureCredential",
    region: REGION,
    expiresOn: new Date(token.expiresOnTimestamp).toISOString(),
  };
}

async function getDbPassword() {
  if (process.env.DB_PASSWORD) {
    return { source: "env", value: process.env.DB_PASSWORD };
  }
  const client = getSecretClient();
  const secret = await client.getSecret(DB_SECRET_NAME);
  if (!secret.value) {
    const err = new Error("Secret v Key Vault neobsahuje hodnotu hesla.");
    err.statusCode = 503;
    throw err;
  }
  return { source: "key-vault", secretName: DB_SECRET_NAME, value: secret.value };
}

async function listBlobs(prefix = "") {
  const serviceClient = getBlobServiceClient();
  const containerClient = serviceClient.getContainerClient(STORAGE_CONTAINER);
  const items = [];

  for await (const blob of containerClient.listBlobsFlat({ prefix })) {
    items.push({
      name: blob.name,
      size: blob.properties.contentLength ?? null,
      lastModified: blob.properties.lastModified ?? null,
    });
    if (items.length >= 50) break;
  }

  return {
    container: STORAGE_CONTAINER,
    region: REGION,
    items,
  };
}

async function uploadBlob(name, content, contentType = "text/plain; charset=utf-8") {
  const serviceClient = getBlobServiceClient();
  const containerClient = serviceClient.getContainerClient(STORAGE_CONTAINER);
  const blockBlobClient = containerClient.getBlockBlobClient(name);
  const buffer = Buffer.from(content, "utf8");

  const res = await blockBlobClient.upload(buffer, buffer.length, {
    blobHTTPHeaders: { blobContentType: contentType },
  });

  return {
    container: STORAGE_CONTAINER,
    name,
    etag: res.etag || null,
  };
}

async function pingDatabase() {
  const host = process.env.DB_HOST || "";
  if (!host) {
    const err = new Error(
      "Nastav DB_HOST (např. todo-db.postgres.database.azure.com)."
    );
    err.statusCode = 503;
    throw err;
  }

  const secret = await getDbPassword();
  const ssl = process.env.DB_SSL !== "false" ? { rejectUnauthorized: false } : false;
  const pool = new Pool({
    host,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || "todo",
    user: process.env.DB_USER || "postgres",
    password: secret.value,
    ssl,
    connectionTimeoutMillis: 5000,
  });

  try {
    const result = await pool.query(
      "SELECT NOW() AS server_time, current_database() AS database"
    );
    return {
      host,
      database: result.rows[0]?.database,
      serverTime: result.rows[0]?.server_time,
      passwordSource: secret.source,
    };
  } finally {
    await pool.end();
  }
}

module.exports = {
  REGION,
  PACKAGES,
  credential,
  getStatus,
  getSecretClient,
  getBlobServiceClient,
  checkIdentity,
  getDbPassword,
  listBlobs,
  uploadBlob,
  pingDatabase,
};
