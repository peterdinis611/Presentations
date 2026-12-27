const fs = require("fs");
const path = require("path");

function read(rel) {
  return fs.readFileSync(path.join(__dirname, rel), "utf8");
}

function hasSecret(text) {
  return /password\s*[:=]\s*\S+|AKIA[0-9A-Z]{16}|aws_secret_access_key|BEGIN (RSA |EC )?PRIVATE KEY/i.test(text);
}

const files = [
  "deploy/ecr.yml",
  "deploy/task.yml",
  "deploy/rds.yml",
  "deploy/alb.yml",
  "deploy/dns.yml",
  "deploy/alarm.yml",
  "deploy/pipeline.yml",
  "iam/deploy-policy.json",
];

let ok = true;
for (const file of files) {
  const text = read(file);
  if (hasSecret(text)) {
    console.error("CHYBA tajemství v " + file);
    ok = false;
  } else {
    console.log("OK  " + file + " bez hesla a bez access key");
  }
}

const ecr = read("deploy/ecr.yml");
const task = read("deploy/task.yml");
const rds = read("deploy/rds.yml");

const region = (ecr.match(/region:\s*(\S+)/) || [])[1];
const repo = (ecr.match(/repository:\s*(\S+)/) || [])[1];
const tag = String((ecr.match(/tag:\s*(\S+)/) || [])[1] || '').replace(/^["']|["']$/g, '');
const port = (task.match(/container_port:\s*(\S+)/) || [])[1];
const health = (task.match(/health:\s*(\S+)/) || [])[1];
const secret = (rds.match(/secret_name:\s*(\S+)/) || [])[1];
const domain = (read("deploy/dns.yml").match(/domain:\s*(\S+)/) || [])[1];
const alarm = (read("deploy/alarm.yml").match(/metric:\s*(\S+)/) || [])[1];

console.log("");
console.log("Plán nasazení na AWS (jen výpis, nic se v cloudu nespouští):");
console.log("1. docker build → tag " + repo + ":" + tag);
console.log("2. push do ECR v regionu " + region);
console.log("3. služba poslouchá na portu " + port + ", health " + health);
console.log("4. heslo k RDS přijde ze Secrets Manager: " + secret);
console.log("5. veřejný vstup je ALB, jméno " + domain);
console.log("6. alarm hlídá " + alarm + ", pipeline bere tag z gitu");

if (!ok) process.exit(1);
