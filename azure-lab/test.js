const assert = require("assert");
const { execFileSync } = require("child_process");
const path = require("path");
const { SecretClient } = require("@azure/keyvault-secrets");
const { BlobServiceClient } = require("@azure/storage-blob");
const azure = require("./azure");
const { app } = require("./server");

async function run() {
  assert.strictEqual(typeof azure.credential.getToken, "function");

  const secretClient = new SecretClient("https://kv-todo-lab.vault.azure.net", azure.credential);
  assert.strictEqual(typeof secretClient.getSecret, "function");

  const blobClient = new BlobServiceClient("https://todolabstorage.blob.core.windows.net", azure.credential);
  assert.strictEqual(typeof blobClient.getContainerClient, "function");

  execFileSync(process.execPath, [path.join(__dirname, "plan.js")], { stdio: "pipe" });

  const server = await new Promise((resolve) => {
    const instance = app.listen(0, "127.0.0.1", () => resolve(instance));
  });

  try {
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;

    const healthRes = await fetch(`${baseUrl}/health`);
    assert.strictEqual(healthRes.status, 200);
    const health = await healthRes.json();
    assert.strictEqual(health.ok, true);
    assert.strictEqual(health.cloud, "azure");
    assert.strictEqual(health.region, azure.REGION);

    const rootRes = await fetch(`${baseUrl}/`);
    assert.strictEqual(rootRes.status, 200);
    const root = await rootRes.json();
    assert.ok(root.packages.includes("@azure/identity"));
    assert.ok(root.packages.includes("@azure/keyvault-secrets"));
    assert.ok(root.packages.includes("@azure/storage-blob"));
    assert.ok(root.packages.includes("pg"));

    const badUpload = await fetch(`${baseUrl}/files`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: "ahoj" }),
    });
    assert.strictEqual(badUpload.status, 400);

    console.log("azure-lab test ok");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
