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

Object.assign(window, {
  groupPick, regionPick, idPick, acrPick, appPick, vaultPick, healthPick, quiz,
});

document.addEventListener('DOMContentLoaded', () => {
  groupPick('one');
  regionPick('eu');
  idPick('mi');
  acrPick(1);
  appPick('containerapps');
  vaultPick('good');
  healthPick(true);
});
