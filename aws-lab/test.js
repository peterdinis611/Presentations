const assert = require("assert");
const { execFileSync } = require("child_process");
const path = require("path");
const aws = require("./aws");
const { app } = require("./server");

async function run() {
  assert.strictEqual(typeof aws.stsClient.send, "function");
  assert.strictEqual(typeof aws.secretsClient.send, "function");
  assert.strictEqual(typeof aws.s3Client.send, "function");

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
    assert.strictEqual(health.cloud, "aws");
    assert.strictEqual(health.region, aws.REGION);

    const rootRes = await fetch(`${baseUrl}/`);
    assert.strictEqual(rootRes.status, 200);
    const root = await rootRes.json();
    assert.ok(root.packages.includes("@aws-sdk/client-s3"));
    assert.ok(root.packages.includes("@aws-sdk/client-secrets-manager"));
    assert.ok(root.packages.includes("@aws-sdk/client-sts"));
    assert.ok(root.packages.includes("pg"));

    const badUpload = await fetch(`${baseUrl}/files`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: "ahoj" }),
    });
    assert.strictEqual(badUpload.status, 400);

    console.log("aws-lab test ok");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
