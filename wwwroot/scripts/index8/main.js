function regionPick(kind) {
  const out = document.getElementById('region-out');
  if (!out) return;
  if (kind === 'us') {
    out.textContent = 'us-east-1 — Virginie\nDaleko od Evropy. Delší odezva a data můžou být mimo EU.';
    return;
  }
  out.textContent = 'eu-central-1 — Frankfurt\nBlíž k uživatelům v ČR. Stejný kód, jiný region v konfiguraci.';
}

function iamPick(kind) {
  const out = document.getElementById('iam-out');
  if (!out) return;
  if (kind === 'root') {
    out.textContent = 'Root účet\nUmí všechno: mazat, platit, zakládat další účty.\nNa každodenní deploy ho nepoužívej.';
    return;
  }
  if (kind === 'admin') {
    out.textContent = 'Policy AdministratorAccess\nPipeline by mohla smazat celý účet.\nTo je zbytečně široké právo.';
    return;
  }
  out.textContent = 'Úzká role pro deploy\necr:PutImage + secretsmanager:GetSecretValue\nJen nahrát image a přečíst jedno heslo.';
}

function ecrPick(step) {
  const STEPS = {
    1: 'docker build -t todo-api:1.0.0 .\nImage vznikne lokálně. Tag 1.0.0 jde později vrátit.',
    2: 'docker tag todo-api:1.0.0 123.dkr.ecr.eu-central-1.amazonaws.com/todo-api:1.0.0\nURI říká účet, region i repository.',
    3: 'aws ecr get-login-password | docker login …\nDocker dostane krátkodobé právo nahrát image. Heslo do gitu nepatří.',
    4: 'docker push …/todo-api:1.0.0\nECR image uloží. Služba ho potom jen stáhne a spustí.',
  };
  const out = document.getElementById('ecr-out');
  if (out) out.textContent = STEPS[step] || '';
}

function computePick(kind) {
  const out = document.getElementById('compute-out');
  if (!out) return;
  const MAP = {
    ec2: 'EC2 = vlastní virtuální počítač.\nInstaluješ Docker, hlídáš disk, záplaty i restart. Nejvíc práce.',
    ecs: 'ECS = orchestrace kontejnerů.\nPopíšeš task: image, CPU, paměť, port 3000. AWS stroje spravuje za tebe víc než EC2.',
    apprunner: 'App Runner = nejkratší cesta.\nDáš image z ECR a health /health. AWS spustí službu a veřejnou URL.',
  };
  out.textContent = MAP[kind] || '';
}

function secretPick(kind) {
  const out = document.getElementById('secret-out');
  if (!out) return;
  if (kind === 'bad') {
    out.textContent = 'DB_PASSWORD=tajne123 v deploy/task.yml\nSoubor je v gitu. Heslo uvidí každý, kdo má repozitář.';
    return;
  }
  out.textContent = 'secret_name: todo/db-password\nHodnota žije v Secrets Manager.\nKontejner ji dostane jako process.env.DB_PASSWORD.';
}

function albPick(ok) {
  const out = document.getElementById('alb-out');
  if (!out) return;
  out.textContent = ok
    ? 'ALB → GET /health → 200\nCíl zůstane v rotaci. Uživatel jde na HTTPS, kontejner je vzadu.'
    : 'ALB → GET /health → 500\nCíl vypadne z rotace. Provoz jde na zdravou kopii, nebo služba hlásí chybu.';
}

function dnsPick(kind) {
  const out = document.getElementById('dns-out');
  if (!out) return;
  if (kind === 'raw') {
    out.textContent = 'http://todo-alb-123.eu-central-1.elb.amazonaws.com\nFunguje, ale jméno je dlouhé a bez vlastního certifikátu.';
    return;
  }
  out.textContent = 'https://todo.example.cz\nRoute 53 ukáže na ALB. ACM drží certifikát. Node dál mluví HTTP uvnitř.';
}

function alarmPick(kind) {
  const out = document.getElementById('alarm-out');
  if (!out) return;
  if (kind === 'down') {
    out.textContent = 'HealthyHostCount = 0\nAlarm: služba nemá zdravý cíl. Podívej se na /health a logy v CloudWatch.';
    return;
  }
  out.textContent = 'HealthyHostCount = 2\nObě kopie odpovídají na /health. Alarm mlčí.';
}

function pipePick(step) {
  const STEPS = {
    1: 'push do main\nGitHub Actions stáhne kód a pustí test.',
    2: 'docker build -t todo-api:$GITHUB_SHA .\nTag je commit, ne jen latest.',
    3: 'OIDC role → docker push do ECR\nAccess key ve workflow není.',
    4: 'služba dostane nový image\nKdyž /health spadne, vrať předchozí tag.',
  };
  const out = document.getElementById('pipe-out');
  if (out) out.textContent = STEPS[step] || '';
}

Object.assign(window, {
  regionPick, iamPick, ecrPick, computePick, secretPick, albPick, dnsPick, alarmPick, pipePick, quiz,
});

document.addEventListener('DOMContentLoaded', () => {
  regionPick('eu');
  iamPick('role');
  ecrPick(1);
  computePick('apprunner');
  secretPick('good');
  albPick(true);
  dnsPick('name');
  alarmPick('ok');
  pipePick(1);
});
