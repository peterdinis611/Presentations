function gitPick(step) {
  const STEPS = {
    1: 'git checkout -b feature/health — nová větev z main',
    2: 'Upravíš kód a uděláš commit: git commit -m "Přidat /health"',
    3: 'git push -u origin feature/health — větev jde na server',
    4: 'Pull request: kolega zkontroluje změnu před sloučením do main',
  };
  const msg = document.getElementById('git-msg');
  if (msg) msg.textContent = STEPS[step] || '';
}

function envPick(kind) {
  const out = document.getElementById('env-out');
  if (!out) return;
  if (kind === 'bad') {
    out.textContent = 'const password = "tajne123";\n// heslo je v gitu — kdokoli s repozitářem ho uvidí';
    return;
  }
  out.textContent = 'const password = process.env.DB_PASSWORD;\n// hodnota přijde z prostředí serveru, ne ze souboru v gitu';
}

function dockerPick(kind) {
  const out = document.getElementById('docker-out');
  if (!out) return;
  if (kind === 'image') {
    out.textContent = 'Image = recept + zabalené soubory.\nStejný image spustíš na notebooku i na serveru.';
    return;
  }
  out.textContent = 'Container = běžící instance image.\ndocker run pustí proces, docker stop ho ukončí.';
}

function composePick(kind) {
  const out = document.getElementById('compose-out');
  if (!out) return;
  if (kind === 'up') {
    out.textContent = '$ docker compose up --build\n✔ api     Started\n✔ db      Healthy\nAPI poslouchá na http://localhost:3000';
    return;
  }
  out.textContent = '$ docker compose down\n✔ api     Stopped\n✔ db      Stopped\nData v volume zůstanou, dokud nesmažeš volume.';
}

function ciPick(kind) {
  const out = document.getElementById('ci-out');
  if (!out) return;
  const MAP = {
    push: 'on: push\nPipeline se spustí po každém pushi do větve.',
    test: 'job test\nnpm ci && npm test\nKdyž test spadne, merge se nemá pustit.',
    build: 'job build\ndocker build -t todo-api .\nOvěří, že image opravdu vznikne.',
  };
  out.textContent = MAP[kind] || '';
}

function healthPick(ok) {
  const out = document.getElementById('health-out');
  if (!out) return;
  out.textContent = ok
    ? 'GET /health → 200\n{ "ok": true, "uptime": 128 }\nLoad balancer nechá server v provozu.'
    : 'GET /health → 500\n{ "ok": false }\nServer je venku z rotace, dokud se neuzdraví.';
}

function nginxPick(kind) {
  const out = document.getElementById('nginx-out');
  if (!out) return;
  if (kind === 'direct') {
    out.textContent = 'Prohlížeč → http://server:3000\nNode je vidět přímo. Port API musí být otevřený ven.';
    return;
  }
  out.textContent = 'Prohlížeč → http://server/  (nginx :80)\nnginx → http://api:3000\nVenku je jen nginx. Node zůstane ve vnitřní síti.';
}

function cloudPick(kind) {
  const out = document.getElementById('cloud-out');
  if (!out) return;
  if (kind === 'azure') {
    out.textContent = 'docker build → ACR → Container Apps\nheslo z Key Vault → Azure Database\nvstup: Application Gateway + GET /health';
    return;
  }
  out.textContent = 'docker build → ECR → ECS / App Runner\nheslo ze Secrets Manager → RDS\nvstup: ALB + GET /health';
}

Object.assign(window, {
  gitPick, envPick, dockerPick, composePick, ciPick, healthPick, nginxPick, cloudPick, quiz,
});

document.addEventListener('DOMContentLoaded', () => {
  gitPick(1);
  envPick('good');
  dockerPick('image');
  composePick('up');
  ciPick('push');
  healthPick(true);
  nginxPick('proxy');
  cloudPick('aws');
});
