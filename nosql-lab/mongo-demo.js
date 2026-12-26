const { MongoClient, ObjectId } = require("mongodb");
const { MongoMemoryServer } = require("mongodb-memory-server");

async function main() {
  const mongod = await MongoMemoryServer.create();
  const client = new MongoClient(mongod.getUri());
  await client.connect();

  const todos = client.db("kurz").collection("todos");

  const vlozeny = await todos.insertOne({
    text: "Nakoupit",
    hotovo: false,
    stitky: ["obchod"],
    autor: { jmeno: "Anna" },
  });
  await todos.insertMany([
    { text: "Naučit JOIN", hotovo: false, stitky: ["skola"], autor: { jmeno: "Anna" } },
    { text: "Napsat API", hotovo: true, stitky: ["prace"], autor: { jmeno: "Petr" } },
  ]);

  console.log("=== insertOne ===");
  console.log("nové _id:", vlozeny.insertedId.toString());

  console.log("=== find hotovo: false ===");
  console.log(await todos.find({ hotovo: false }).project({ text: 1, stitky: 1 }).toArray());

  console.log("=== findOne ===");
  console.log(await todos.findOne({ _id: new ObjectId(vlozeny.insertedId) }));

  await todos.updateOne({ _id: vlozeny.insertedId }, { $set: { hotovo: true } });
  await todos.updateOne({ _id: vlozeny.insertedId }, { $push: { stitky: "doma" } });

  console.log("=== po $set a $push ===");
  console.log(await todos.findOne({ _id: vlozeny.insertedId }));

  console.log("=== filtr: stitky obsahuje skola ===");
  console.log(await todos.find({ stitky: "skola" }).toArray());

  await todos.deleteOne({ text: "Napsat API" });
  console.log("=== po deleteOne, zbývá ===");
  console.log(await todos.find({}).project({ text: 1, hotovo: 1 }).toArray());

  await client.close();
  await mongod.stop();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
