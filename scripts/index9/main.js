function groupPick(kind) {
  const out = document.getElementById('group-out');
  if (!out) return;
  if (kind === 'mess') {
    out.textContent = 'Prostředky rozházené po účtu\nPo cvičení nevíš, co smazat. Databáze běží dál a účet roste.';
    return;
  }
  out.textContent = 'Všechno v rg-todo-lab\nRegistry, aplikace, databáze i vault.\nNa konci smažeš jednu resource group.';
}

function regionPick(kind) {
  const out = document.getElementById('region-out');
  if (!out) return;
  if (kind === 'us') {
    out.textContent = 'eastus — Virginie\nDaleko od Evropy. Delší odezva a data můžou být mimo EU.';
    return;
  }
  out.textContent = 'westeurope — Nizozemsko\nBlíž k uživatelům v ČR. Stejný kód, jiný region v konfiguraci.';
}

function idPick(kind) {
  const out = document.getElementById('id-out');
  if (!out) return;
  const MAP = {
    user: 'Uživatel v Entra ID\nČlověk se přihlásí do portálu. Heslo a MFA patří člověku, ne pipeline.',
    sp: 'Service principal\nIdentita aplikace nebo CI. Má client ID, secret žije mimo git.',
    mi: 'Managed identity\nAzure identitu přiřadí službě sám. V kódu není žádný klíč.',
  };
  out.textContent = MAP[kind] || '';
}

function acrPick(step) {
  const STEPS = {
    1: 'docker build -t todo-api:1.0.0 .\nImage vznikne lokálně. Tag 1.0.0 jde později vrátit.',
    2: 'docker tag todo-api:1.0.0 todolabacr.azurecr.io/todo-api:1.0.0\nLogin server říká jméno registry.',
    3: 'az acr login --name todolabacr\nDocker dostane právo nahrát image. Heslo do gitu nepatří.',
    4: 'docker push todolabacr.azurecr.io/todo-api:1.0.0\nACR image uloží. Container Apps ho potom stáhnou.',
  };
  const out = document.getElementById('acr-out');
  if (out) out.textContent = STEPS[step] || '';
}

function appPick(kind) {
  const out = document.getElementById('app-out');
  if (!out) return;
  const MAP = {
    appservice: 'App Service\nJednoduchý web nebo API. Umí kontejner, ale míň skládá víc služeb najednou.',
    containerapps: 'Container Apps\nSpustí image z ACR, dá veřejný ingress a health /health. Pro tohle API nejkratší cesta.',
    aks: 'AKS = Kubernetes\nNejvíc kontroly i nejvíc práce. Na první nasazení zbytečně velké.',
  };
  out.textContent = MAP[kind] || '';
}

function vaultPick(kind) {
  const out = document.getElementById('vault-out');
  if (!out) return;
  if (kind === 'bad') {
    out.textContent = 'DB_PASSWORD=tajne123 v deploy/container-app.yml\nSoubor je v gitu. Heslo uvidí každý, kdo má repozitář.';
    return;
  }
  out.textContent = 'vault: kv-todo-lab\nsecret: db-password → env DB_PASSWORD\nHodnota žije v Key Vault, kód čte process.env.';
}

function healthPick(ok) {
  const out = document.getElementById('health-out');
  if (!out) return;
  out.textContent = ok
    ? 'Ingress → GET /health → 200\nContainer Apps nechá revizi v provozu.'
    : 'Ingress → GET /health → 500\nNová revize se nemá pustit k uživatelům, dokud health neprojde.';
}

function dnsPick(kind) {
  const out = document.getElementById('dns-out');
  if (!out) return;
  if (kind === 'raw') {
    out.textContent = 'https://todo-api.westeurope.azurecontainerapps.io\nFunguje, ale jméno patří Azure, ne tobě.';
    return;
  }
  out.textContent = 'https://todo.example.cz\nDNS ukáže na ingress. Certifikát je managed. Node dál mluví HTTP uvnitř.';
}

function scalePick(kind) {
  const out = document.getElementById('scale-out');
  if (!out) return;
  if (kind === 'load') {
    out.textContent = 'Hodně požadavků\nContainer Apps přidá kopie až do max_replicas: 3.\nKaždá kopie musí projít /health.';
    return;
  }
  out.textContent = 'Klid\nBěží min_replicas: 1.\nŠkálování na nulu ušetří peníze, ale první požadavek chvíli čeká.';
}

function pipePick(step) {
  const STEPS = {
    1: 'push do main\nGitHub Actions stáhne kód a pustí test.',
    2: 'docker build -t todo-api:$GITHUB_SHA .\nTag je commit, ne jen latest.',
    3: 'federovaná identita → docker push do ACR\nClient secret ve workflow není.',
    4: 'Container Apps dostanou novou revizi\nKdyž /health spadne, vrať předchozí tag.',
  };
  const out = document.getElementById('pipe-out');
  if (out) out.textContent = STEPS[step] || '';
}

Object.assign(window, {
  groupPick, regionPick, idPick, acrPick, appPick, vaultPick, healthPick, dnsPick, scalePick, pipePick, quiz,
});

document.addEventListener('DOMContentLoaded', () => {
  groupPick('one');
  regionPick('eu');
  idPick('mi');
  acrPick(1);
  appPick('containerapps');
  vaultPick('good');
  healthPick(true);
  dnsPick('name');
  scalePick('idle');
  pipePick(1);
});
