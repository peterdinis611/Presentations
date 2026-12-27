const fs = require("fs");
const path = require("path");

function read(rel) {
  return fs.readFileSync(path.join(__dirname, rel), "utf8");
}

function hasSecret(text) {
  return /password\s*[:=]\s*\S+|client_secret\s*[:=]|AccountKey=|BEGIN (RSA |EC )?PRIVATE KEY/i.test(text);
}

const files = [
  "deploy/resource-group.yml",
  "deploy/acr.yml",
  "deploy/container-app.yml",
  "deploy/database.yml",
  "deploy/keyvault.yml",
  "deploy/dns.yml",
  "deploy/scale.yml",
  "deploy/pipeline.yml",
];

let ok = true;
for (const file of files) {
  const text = read(file);
  if (hasSecret(text)) {
    console.error("CHYBA tajemství v " + file);
    ok = false;
  } else {
    console.log("OK  " + file + " bez hesla a bez client secret");
  }
}

const group = read("deploy/resource-group.yml");
const acr = read("deploy/acr.yml");
const app = read("deploy/container-app.yml");
const vault = read("deploy/keyvault.yml");

const rg = (group.match(/name:\s*(\S+)/) || [])[1];
const location = (group.match(/location:\s*(\S+)/) || [])[1];
const registry = (acr.match(/registry:\s*(\S+)/) || [])[1];
const image = (app.match(/image:\s*(\S+)/) || [])[1];
const health = (app.match(/health:\s*(\S+)/) || [])[1];
const secret = (vault.match(/secret:\s*(\S+)/) || [])[1];
const domain = (read("deploy/dns.yml").match(/domain:\s*(\S+)/) || [])[1];
const maxReplicas = (read("deploy/scale.yml").match(/max_replicas:\s*(\S+)/) || [])[1];

console.log("");
console.log("Plán nasazení na Azure (jen výpis, nic se v cloudu nespouští):");
console.log("1. resource group " + rg + " v regionu " + location);
console.log("2. image do ACR " + registry);
console.log("3. Container Apps spustí " + image + ", health " + health);
console.log("4. heslo k databázi přijde z Key Vault: " + secret);
console.log("5. veřejné jméno " + domain + ", nejvýš " + maxReplicas + " kopie");
console.log("6. po cvičení smaž celou resource group");

if (!ok) process.exit(1);
