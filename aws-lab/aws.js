const { S3Client, ListObjectsV2Command, PutObjectCommand } = require("@aws-sdk/client-s3");
const { SecretsManagerClient, GetSecretValueCommand } = require("@aws-sdk/client-secrets-manager");
const { STSClient, GetCallerIdentityCommand } = require("@aws-sdk/client-sts");
const { Pool } = require("pg");

const REGION = process.env.AWS_REGION || "eu-central-1";
const S3_BUCKET = process.env.S3_BUCKET || "";
const DB_SECRET_NAME = process.env.DB_SECRET_NAME || "";

const stsClient = new STSClient({ region: REGION });
const secretsClient = new SecretsManagerClient({ region: REGION });
const s3Client = new S3Client({ region: REGION });

const PACKAGES = [
  "@aws-sdk/client-sts",
  "@aws-sdk/client-secrets-manager",
  "@aws-sdk/client-s3",
  "pg",
  "express",
  "dotenv",
];

function getStatus() {
  return {
    region: REGION,
    configured: {
      secret: Boolean(DB_SECRET_NAME || process.env.DB_PASSWORD),
      bucket: Boolean(S3_BUCKET),
      database: Boolean(process.env.DB_HOST),
    },
    packages: PACKAGES,
  };
}

async function getCallerIdentity() {
  const res = await stsClient.send(new GetCallerIdentityCommand({}));
  return {
    account: res.Account,
    arn: res.Arn,
    userId: res.UserId,
    region: REGION,
  };
}

async function getDbPassword() {
  if (process.env.DB_PASSWORD) {
    return { source: "env", value: process.env.DB_PASSWORD };
  }
  if (!DB_SECRET_NAME) {
    const err = new Error("Nastav DB_SECRET_NAME (Secrets Manager) nebo lokálně DB_PASSWORD v .env.");
    err.statusCode = 503;
    throw err;
  }

  const res = await secretsClient.send(
    new GetSecretValueCommand({ SecretId: DB_SECRET_NAME })
  );
  const raw = res.SecretString || "";
  let value = raw;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.password === "string") {
      value = parsed.password;
    }
  } catch {
    // Secret je uložený jako prostý řetězec, ne JSON.
  }

  if (!value) {
    const err = new Error("Secret v Secrets Manager neobsahuje hodnotu hesla.");
    err.statusCode = 503;
    throw err;
  }

  return { source: "secrets-manager", secretName: DB_SECRET_NAME, value };
}

async function listObjects(prefix = "") {
  if (!S3_BUCKET) {
    const err = new Error("Nastav proměnnou S3_BUCKET pro čtení objektů z Amazon S3.");
    err.statusCode = 503;
    throw err;
  }

  const res = await s3Client.send(
    new ListObjectsV2Command({
      Bucket: S3_BUCKET,
      Prefix: prefix,
      MaxKeys: 50,
    })
  );

  return {
    bucket: S3_BUCKET,
    region: REGION,
    items: (res.Contents || []).map((obj) => ({
      key: obj.Key,
      size: obj.Size,
      lastModified: obj.LastModified,
    })),
  };
}

async function uploadObject(key, content, contentType = "text/plain; charset=utf-8") {
  if (!S3_BUCKET) {
    const err = new Error("Nastav proměnnou S3_BUCKET pro nahrání objektu do Amazon S3.");
    err.statusCode = 503;
    throw err;
  }

  const res = await s3Client.send(
    new PutObjectCommand({
      Bucket: S3_BUCKET,
      Key: key,
      Body: Buffer.from(content, "utf8"),
      ContentType: contentType,
    })
  );

  return {
    bucket: S3_BUCKET,
    key,
    etag: res.ETag || null,
  };
}

async function pingDatabase() {
  const host = process.env.DB_HOST || "";
  if (!host) {
    const err = new Error("Nastav DB_HOST (např. endpoint RDS PostgreSQL).");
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
  stsClient,
  secretsClient,
  s3Client,
  getStatus,
  getCallerIdentity,
  getDbPassword,
  listObjects,
  uploadObject,
  pingDatabase,
};
