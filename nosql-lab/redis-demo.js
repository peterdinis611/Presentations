const { createClient } = require("redis");

async function main() {
  const redis = createClient({ url: process.env.REDIS_URL || "redis://127.0.0.1:6379" });
  redis.on("error", () => {});

  try {
    await redis.connect();
  } catch (err) {
    console.error("Redis neběží na 127.0.0.1:6379.");
    console.error("Spusť server, například: redis-server");
    process.exit(1);
  }

  await redis.set("session:42", JSON.stringify({ userId: 1, jmeno: "Anna" }));
  console.log("=== GET session:42 ===");
  console.log(JSON.parse(await redis.get("session:42")));

  await redis.set("todos:all", JSON.stringify([{ id: 1, text: "Nakoupit" }]), { EX: 5 });
  console.log("=== cache TTL ===");
  console.log("TTL sekund:", await redis.ttl("todos:all"));
  console.log("GET todos:all:", await redis.get("todos:all"));

  await redis.del("todos:all");
  console.log("=== po DEL ===");
  console.log("GET todos:all:", await redis.get("todos:all"));

  await redis.del("session:42");
  await redis.quit();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
