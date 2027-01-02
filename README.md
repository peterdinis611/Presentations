# Kurz webového vývoje

Jeden Blazor Web App projekt: jedenáct navazujících přednášek v prohlížeči, živá laboratoř s editorem Monaco a spustitelné ukázky. Texty lekcí jsou česky. Prezentace běží na Reveal.js, umí světlý i tmavý režim a kvízy.

Laboratoř je součást kurzu, ne jen ukázka: ve slidu i na stránce `/lab.html` píšeš skutečné soubory ve složkách, ukládají se do prohlížeče a po **Spustit** se kód opravdu provede.

---

## Co v kurzu je

| Soubor / složka | K čemu slouží |
|-----------------|----------------|
| `Kurz.csproj`, `Program.cs` | Blazor host kurzu a API laboratoře |
| `Components/Pages/Home.razor` | Hlavní stránka se seznamem všech prezentací (`/`) |
| `Components/Pages/Lekce1.razor` | Lekce 1 — HTML, CSS, JavaScript, formuláře, vizitka (`/index.html`) |
| `Components/Pages/Lekce2.razor` | Lekce 2 — React (`/index2.html`) |
| `Components/Pages/Lekce3.razor` | Lekce 3 — Node.js, HTTP, Express, SQLite (`/index3.html`) |
| `Components/Pages/Lekce4.razor` | Lekce 4 — TypeScript (`/index4.html`) |
| `Components/Pages/Lekce5.razor` | Lekce 5 — SQL, JOIN, MongoDB, Redis (`/index5.html`) |
| `Components/Pages/Lekce6.razor` | Lekce 6 — NestJS (`/index6.html`) |
| `Components/Pages/Lekce7.razor` | Lekce 7 — DevOps (`/index7.html`) |
| `Components/Pages/Lekce8.razor` | Lekce 8 — AWS (`/index8.html`) |
| `Components/Pages/Lekce9.razor` | Lekce 9 — Azure (`/index9.html`) |
| `Components/Pages/Lekce10.razor` | Lekce 10 — C#, ASP.NET, Blazor, Azure (`/index10.html`) |
| `Components/Pages/Lekce11.razor` | Lekce 11 — Web Components, Shadow DOM, sloty, TypeScript (`/index11.html`) |
| `Components/Pages/Lab.razor` | Celá dílna: strom projektů, Monaco, náhled, konzole (`/lab.html`) |
| `Services/LabRuntime.cs` | Spouštění Node / SQL / Nest / C# z laboratoře |
| `wwwroot/scripts/` | Skripty přednášek a laboratoře |
| `wwwroot/assets/ide.js` | Editor, souborový systém, běh kódu |
| `wwwroot/assets/projects.js` | Startovní projekty laboratoře (složky + soubory) |
| `wwwroot/assets/deck.css`, `wwwroot/assets/deck.js` | Společný vzhled lekcí 3–11 |
| `moje-todo-app/` | Hotová React + Redux aplikace z lekce 2 |
| `todo-api/` | Hotové Express + SQLite API z lekce 3 |
| `sql-lab/` | SQL ukázky: vztahy, JOIN, transakce |
| `nosql-lab/` | MongoDB a Redis ukázky |
| `nest-todo-api/` | Hotové NestJS + TypeORM API z lekce 6 |
| `devops-lab/` | Dockerfile, nginx, Compose, cloud a CI ukázka z lekce 7 |
| `aws-lab/` | Express + AWS SDK v3 (`STS`, `Secrets Manager`, `S3`), `pg`, IAM policy a plán nasazení z lekce 8 |
| `azure-lab/` | Express + Azure SDK (`Identity`, `Key Vault`, `Blob Storage`), `pg` a plán nasazení z lekce 9 |
| `aspnet-todo-api/` | Hotové ASP.NET Core API, Dockerfile a Azure YAML z lekce 10 |
| `blazor-todo-app/` | Hotová Blazor Web App se seznamem úkolů z lekce 10 |

Doporučené pořadí: `/index.html` → `/index2.html` → `/index3.html` → `/index4.html` → `/index5.html` → `/index6.html` → `/index7.html` → `/index8.html` → `/index9.html` → `/index10.html` → `/index11.html`.

---

## Rychlý start celého kurzu

Potřebuješ [.NET SDK](https://dotnet.microsoft.com/) **10**, prohlížeč a pro lekce 2–7 také [Node.js](https://nodejs.org/) **18+** (doporučeno 20 LTS).

Jednou nainstaluj závislosti ukázkových projektů (laboratoř z nich bere knihovny):

```bash
cd todo-api && npm install && cd ..
cd sql-lab && npm install && cd ..
cd nest-todo-api && npm install && cd ..
cd moje-todo-app && npm install && cd ..
cd nosql-lab && npm install && cd ..
cd aws-lab && npm install && cd ..
cd azure-lab && npm install && cd ..
```

Pak v kořeni kurzu:

```bash
dotnet run
```

Otevři:

- hlavní stránka: [http://127.0.0.1:8780/](http://127.0.0.1:8780/)
- laboratoř: [http://127.0.0.1:8780/lab.html](http://127.0.0.1:8780/lab.html)

HTML, CSS, JS a React umí laboratoř spustit v prohlížeči. SQL, Node, Express, TypeScript, Nest, C# a ASP.NET běží přes Blazor host (`dotnet run`). Node projekty ještě potřebují `node` v PATH.

Jiný port: `dotnet run --urls http://127.0.0.1:8790`.

---

## Jak ovládat přednášku

- **→** nebo **mezerník** — další slide  
- **←** — zpět  
- **☀️ / 🌙** vlevo nahoře — světlý / tmavý režim (ukládá se do prohlížeče)  
- **↑ Začátek** — skok na první slide  
- **Laboratoř** vpravo nahoře — otevře `lab.html` s projekty dané lekce  

Na slidech s editorem mezerník neposouvá prezentaci, dokud píšeš v Monaco. **Ctrl / ⌘ + Enter** spustí projekt. **Celá obrazovka** zvětší editor přes celý slide.

---

## Laboratoř — editor, složky, běh kódu

Laboratoř vypadá jako malé IDE:

1. **Vlevo strom** — soubory a složky (`css/`, `js/`, `src/components/`, `routes/`, `db/`, `queries/`, `src/todos/dto/`…). Složku sbalíš kliknutím.
2. **Záložky** — otevřené soubory. Křížek záložku zavře, soubor ve stromu zůstane.
3. **Monaco** — stejný editorový základ jako VS Code: zvýraznění, TypeScript, SQL, HTML, CSS.
4. **Náhled / tabulka** — u webu a Reactu iframe, u SQL výsledek dotazu.
5. **Konzole** — `console.log`, chyby, výstup Node, odpověď `GET /todos`.

Tlačítka:

- **+ soubor** — nový soubor, klidně `src/utils/pomoc.ts`
- **+ složka** — nová složka ve stromu
- **Obnovit** — vrátí startovní zadání úkolu
- **Spustit** — sestaví náhled nebo opravdu spustí runtime

Úpravy se ukládají do `localStorage` prohlížeče pod klíčem `course-lab:…`. Jiný počítač nebo anonymní okno začne znovu od zadání.

### Co který runtime dělá

| Runtime | Kde běží | Co uvidíš |
|---------|----------|-----------|
| `web` | prohlížeč | HTML + CSS + JS ze složek, náhled stránky |
| `react` | prohlížeč | `.tsx` soubory, komponenty, `useState`, náhled UI |
| `sql` | server (`better-sqlite3`) nebo prohlížeč (`sql.js`) | tabulka výsledku |
| `node` | lokální Node | výstup terminálu |
| `express` | lokální Node | nastartované API, kontrola `GET /todos` |
| `ts` | lokální TypeScript | kompilace `src/` a výstup |
| `nest` | lokální Nest + TypeORM | zkompilovaný server a `GET /todos` |

Server zapisuje běžící projekt do `lab-workspace/` (složka je v `.gitignore`). Express a Nest dostanou volný port, laboratoř se na ně ptá přes `/lab/proxy/…`.

---

## Lekce 1 — `index.html`

Základy webu pro úplného začátečníka.

**Obsah**

- Jak funguje web: prohlížeč, server, soubory, URL
- HTML: tagy, kostra, `head`, nadpisy, text, seznamy, odkazy, obrázky, tabulky
- Formuláře do detailu: `action`, `method`, `label`, `name`, typy polí, `select`, `textarea`
- CSS: kam se píše, selektory, barvy, písmo, hover, responzivita
- JavaScript: vložení, proměnné, podmínky, funkce, pole, DOM, události
- Závěrečný projekt vizitka

**Laboratoř v lekci**

- po HTML kvízu: projekt `html-karta` (`index.html`, `css/`, `js/`)
- po CSS kvízu: `css-tlacitko`
- po JS kvízu: `js-pocitadlo`
- před nástroji: celá `vizitka` se složkou `img/`

Úkoly nutí otevřít správný soubor ve správné složce, ne jen číst slide.

---

## Lekce 2 — `index2.html`

Moderní frontend.

**Obsah**

- npm, Vite, struktura projektu
- React: import/export, komponenty, JSX, props, `useState`, `useEffect`, seznamy
- TypeScript v Reactu: `.tsx`, interface props, `useState<T>`
- Historie: class komponenty → hooks
- Styly: `className`, `App.css`, CSS moduly
- Redux: store, slice, dispatch, selectory
- Složení Todo aplikace

**Laboratoř v lekci**

- `react-komponenta` — `src/components/Pozdrav.tsx`
- `react-stav` — kontrolovaný input v `App.tsx`
- `react-todo` — `src/App.tsx` + `TodoForm` + `TodoList`

Plná aplikace zůstává ve složce `moje-todo-app/`.

```bash
cd moje-todo-app
npm install
npm run dev
```

→ [http://localhost:5173](http://localhost:5173)

Podrobnosti: [moje-todo-app/README.md](moje-todo-app/README.md)

---

## Lekce 3 — `index3.html`

Server v JavaScriptu.

**Obsah**

- Node.js, npm, `require` / `import`
- HTTP a REST: metody, statusy, JSON
- Express: routy, params/query/body, middleware, CRUD, CORS
- SQLite: tabulka, CRUD, parametr `?` proti injection
- Async: Promise, `fs`, event loop, `try/catch` v routě
- Praxe: `Router`, PUT vs PATCH, stránkování, `.env`, `fetch`

**Laboratoř v lekci**

- `node-hello` — skutečný `node hello.js`
- `node-express` — `server.js` + `routes/todos.js`
- `node-sqlite` — `db/schema.sql` + `db.js` + Express

Hotový vzor:

```bash
cd todo-api
npm install
npm start
```

→ [http://localhost:3000/todos](http://localhost:3000/todos)

Podrobnosti: [todo-api/README.md](todo-api/README.md)

---

## Lekce 4 — `index4.html`

TypeScript jako nadstavba JavaScriptu.

**Obsah**

- Kompilace, primitiva, inference, pole
- Objekty, `interface` / `type`, optional, union, intersection
- Funkce, generika, typy REST odpovědi
- `unknown`, narrowing, `null`, moduly, utility typy, `tsconfig`
- Třídy, `implements`, union místo enum
- Type guard, `Promise<T>`, `tsx`, handler API

**Laboratoř v lekci**

- `ts-typy` — `src/typy.ts` + `src/index.ts`, skutečná kompilace
- `ts-guard` — ověření neznámého JSON

Cvičení po lekci: přepsat `todo-api` do TypeScriptu a zapnout `strict`.

---

## Lekce 5 — `index5.html`

Data: tabulky i dokumenty.

**Obsah**

- SQL: klíče, 1:N, M:N, normalizace, SELECT, JOIN, GROUP BY, transakce, indexy
- SQL v Node: `better-sqlite3`, prepared statements, `pg`
- NoSQL: dokumenty, embedding vs reference, Mongo CRUD
- Redis: klíč, TTL, cache
- SQL navíc: `LIKE`, `IN`, `OFFSET`, subquery, `CASE`
- NoSQL v praxi: indexy, `insertMany`, agregace, Redis hash

**Laboratoř v lekci**

- `sql-select` — `db/schema.sql`, `db/seed.sql`, `queries/01-select.sql`
- `sql-join` — `queries/join.sql` a `queries/like.sql`
- `sql-node` — stejné SQL volané z `index.js`

Samostatné skripty:

```bash
cd sql-lab && npm install && npm start
cd nosql-lab && npm install && npm start
npm run redis
```

Redis ukázka potřebuje Redis na `127.0.0.1:6379`. Mongo v `nosql-lab` umí běžet přes `mongodb-memory-server`.

Podrobnosti: [sql-lab/README.md](sql-lab/README.md), [nosql-lab/README.md](nosql-lab/README.md)

---

## Lekce 6 — `index6.html`

NestJS nad SQL.

**Obsah**

- Modul, controller, service, dependency injection
- REST dekorátory, DTO, `ValidationPipe`, HTTP výjimky
- TypeORM: entity, repository, SQLite, vztahy, QueryBuilder
- CLI, pipe, guard, interceptor, middleware
- Migrace vs `synchronize`, stránkování, `ConfigModule`, transakce

**Laboratoř v lekci**

- `nest-hello` — celý strom `src/`, `src/todos/`, `dto/`
- `nest-dto` — validace vstupu, prázdný POST má vrátit 400

Hotový vzor:

```bash
cd nest-todo-api
npm install
npm run start:dev
```

→ [http://localhost:3001/todos](http://localhost:3001/todos)

`synchronize: true` je jen pro učení. V produkci patří migrace.

Podrobnosti: [nest-todo-api/README.md](nest-todo-api/README.md)

---

## Lekce 7 — `index7.html`

DevOps pro aplikaci, kterou už umíš napsat.

**Obsah**

- DevOps jako smyčka vývoje a provozu
- Git: větev, commit, pull request, co nepatří do gitu
- Konfigurace: `.env`, `.env.example`, `process.env`
- Docker: image vs kontejner, Dockerfile, cache, `.dockerignore`
- Compose: API + databáze, porty, volume, jméno služby
- nginx: reverse proxy, port 80, `proxy_pass` na službu `api`
- CI/CD: GitHub Actions, test a build po pushi
- Provoz: `GET /health`, logy, checklist před nasazením
- AWS: ECR, ECS / App Runner, RDS, ALB, Secrets Manager
- Azure: ACR, Container Apps, Azure Database, Key Vault

**Laboratoř v lekci**

- `docker-image` — `Dockerfile` a `.dockerignore`
- `docker-compose` — `compose/docker-compose.yml`
- `ci-workflow` — `.github/workflows/ci.yml`
- `nginx-proxy` — `nginx/default.conf`
- `cloud-target` — `deploy/cloud.yml`

Kontrola v laboratoři běží v Node a ověří povinné kroky v souborech. Skutečný Docker není nutný k odevzdání úkolu.

Hotový vzor:

```bash
cd devops-lab
npm start
docker build -t devops-lab .
docker run --rm -p 3000:3000 devops-lab
cp .env.example .env
docker compose up --build
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health) bez Dockeru, přes Compose nginx [http://127.0.0.1/health](http://127.0.0.1/health)

Podrobnosti: [devops-lab/README.md](devops-lab/README.md)

---

## Lekce 8 — `index8.html`

AWS do detailu: od účtu po běžící API.

**Obsah**

- Účet, root, region `eu-central-1` a zóny dostupnosti
- IAM: user, role, policy, nejméně práv, access key mimo git
- ECR: repository, tag verze, login a push
- EC2, ECS a App Runner, task, port z prostředí, rollback
- RDS PostgreSQL mimo kontejner, neveřejný endpoint
- Secrets Manager: jméno v souboru, hodnota v AWS
- VPC, security group, ALB a `GET /health`
- Tagy, budget, task role, lifecycle image, Fargate
- RDS Multi-AZ, Parameter Store vedle Secrets Manager
- Route 53, ACM, vlastní jméno a HTTPS na ALB
- S3 versioning, CloudWatch alarm, checklist a náklady
- Pipeline: OIDC, tag z commitu, CloudFormation jako další krok

**Laboratoř v lekci**

- `aws-iam` — `iam/deploy-policy.json`
- `aws-ecr` — `deploy/ecr.yml`
- `aws-task` — `deploy/task.yml`
- `aws-rds` — `deploy/rds.yml`
- `aws-alb` — `deploy/alb.yml`
- `aws-pipeline` — `deploy/pipeline.yml`

Kontrola v laboratoři běží v Node. Skutečný účet AWS není nutný.

Hotový vzor:

```bash
cd aws-lab
npm install
npm start
npm run plan
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

Podrobnosti: [aws-lab/README.md](aws-lab/README.md)

---

## Lekce 9 — `index9.html`

Azure do detailu: resource group, kontejner a Key Vault.

**Obsah**

- Tenant, subscription, resource group, region `westeurope`
- Identita: Entra ID, service principal, managed identity
- ACR: registry, tag verze, login a push
- App Service, Container Apps a AKS, ingress, revize
- Azure Database for PostgreSQL mimo kontejner
- Key Vault: jméno v souboru, hodnota v trezoru
- VNet, NSG, Application Gateway a `GET /health`
- Tagy, budget, RBAC rozsah, retention image
- Škála Container Apps, Flexible Server, přístup ke Key Vault
- Vlastní jméno, managed certifikát, HTTPS na ingressu
- Storage bez klíče v gitu, Application Insights
- Pipeline: federovaná identita, Bicep jako další krok
- Checklist a smazání skupiny

**Laboratoř v lekci**

- `azure-group` — `deploy/resource-group.yml`
- `azure-acr` — `deploy/acr.yml`
- `azure-app` — `deploy/container-app.yml`
- `azure-vault` — `deploy/keyvault.yml`
- `azure-db` — `deploy/database.yml`
- `azure-scale` — `deploy/scale.yml`

Kontrola v laboratoři běží v Node. Skutečný účet Azure není nutný.

Hotový vzor:

```bash
cd azure-lab
npm install
npm start
npm run plan
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

Podrobnosti: [azure-lab/README.md](azure-lab/README.md)

---

## Lekce 10 — `index10.html`

C#, ASP.NET Core, Blazor a stejné aplikace na Azure.

**Obsah**

- C#, .NET runtime a SDK, projekt `.csproj`
- Typy `string`, `int`, `bool`, `var` a null
- `record`, `List`, třída `TodoStore`
- ASP.NET minimal API, `GET /health`
- `GET` / `POST /todos`, JSON, kódy 200 / 201 / 400
- DI přes `AddSingleton`, konfigurace a heslo z prostředí
- Data v paměti, connection string až z Key Vaultu
- Blazor: komponenta `.razor`, `@onclick`, `@bind`, Interactive Server
- Docker publish, runtime image, port 8080
- ACR, Container Apps, `target_port: 8080`

**Laboratoř v lekci**

- `cs-hello` — první `Console.WriteLine`
- `cs-todo` — `record` a seznam v konzoli
- `aspnet-health` — běžící `GET /health`
- `aspnet-todos` — `GET` a `POST /todos`
- `aspnet-azure` — `Dockerfile` a `deploy/azure.yml`
- `blazor-hello` — nadpis v `Home.razor`
- `blazor-counter` — tlačítko a stav v Blazoru

C#, ASP.NET i Blazor laboratoř opravdu přeloží přes `dotnet`. Azure YAML kontroluje Node, účet Azure není nutný.

Hotové vzory:

```bash
cd aspnet-todo-api
dotnet run
```

→ [http://127.0.0.1:5080/health](http://127.0.0.1:5080/health)  
→ [http://127.0.0.1:5080/todos](http://127.0.0.1:5080/todos)

```bash
cd blazor-todo-app
dotnet run
```

→ [http://127.0.0.1:5090/](http://127.0.0.1:5090/)  
→ [http://127.0.0.1:5090/health](http://127.0.0.1:5090/health)

V kontejneru aplikace poslouchá na 8080, proto má Azure `target_port: 8080`.

Podrobnosti: [aspnet-todo-api/README.md](aspnet-todo-api/README.md), [blazor-todo-app/README.md](blazor-todo-app/README.md)

---

## Lekce 11 — `index11.html`

Web Components: vlastní HTML značky v prohlížeči, bez frameworku.

**Obsah**

- Custom Elements, název s pomlčkou, `customElements.define`
- Životní cyklus: `connectedCallback`, `attributeChangedCallback`
- `observedAttributes`, atribut vs. property
- Shadow DOM, `mode: "open"`, oddělené styly
- `<slot>`, pojmenované sloty, `<template>`
- `CustomEvent`, `bubbles`, `composed`, `detail`
- Kdy stačí Web Component a kdy framework
- TypeScript: typované metody, `getAttribute`, `CustomEvent<T>`

**Laboratoř v lekci**

- `wc-pozdrav` — první `<kurz-pozdrav>`
- `wc-atributy` — změna atributu `jmeno`
- `wc-shadow` — štítek ve Shadow DOM
- `wc-slot` — karta se sloty
- `wc-udalost` — počítadlo a `kurz-klik`
- `wc-karta` — složená karta s událostí
- `wc-ts-pozdrav` — TypeScript `<kurz-pozdrav>`
- `wc-ts-stitek` — TypeScript Shadow DOM
- `wc-ts-udalost` — TypeScript `CustomEvent`
- `wc-ts-karta` — TypeScript karta s událostí

Náhled běží v prohlížeči. JS i `.ts` vkládá dílna přes `<script src>`. TypeScript se v náhledu přeloží na JavaScript.

---

## Skripty stránek

Skripty lekcí jsou ve `wwwroot/scripts/`:

```text
wwwroot/scripts/
├── index/theme.js     index/main.js
├── index2/theme.js    index2/main.js
├── index3/theme.js    index3/main.js
├── index4/theme.js    index4/main.js
├── index5/theme.js    index5/main.js
├── index6/theme.js    index6/main.js
├── index7/theme.js    index7/main.js
├── index8/theme.js    index8/main.js
├── index9/theme.js    index9/main.js
├── index10/theme.js   index10/main.js
├── index11/theme.js   index11/main.js
└── lab/theme.js       lab/main.js
```

`theme.js` nastaví světlý/tmavý režim ještě před vykreslením. `main.js` obsluhuje ukázky na slidech nebo seznam projektů v laboratoři.

---

## Soubory laboratoře

```text
wwwroot/assets/
├── ide.css          vzhled editoru a stromu
├── ide.js           Monaco, záložky, složky, run
├── projects.js      zadání všech úkolů
├── lab-boot.js      tlačítko Laboratoř v přednáškách
├── deck.css
└── deck.js
wwwroot/scripts/     JS lekcí a laboratoře
Services/LabRuntime.cs   /lab/health + /lab/run
Components/Pages/Lab.razor   celostránková dílna
lab-workspace/       dočasné běhy Node/Nest/C# (vzniká za chodu)
```

API serveru (jen lokálně):

- `GET /lab/health` — server žije
- `POST /lab/run` — spustí projekt (`runtime`, `files`, `entry`)
- `POST /lab/stop` — zastaví běžící studentský server
- `/lab/proxy/:runId/…` — přístup k API, které student právě spustil

---

## Typický průběh hodiny

1. Spusť `dotnet run` a na [hlavní stránce](http://127.0.0.1:8780/) vyber lekci.
2. Projdi výklad a kvíz kapitoly.
3. Na slide **Laboratoř** otevři soubor ze zadání, dopiš kód, dej **Spustit**.
4. Když chceš víc místa, použij **Celá obrazovka** nebo tlačítko **Laboratoř**.
5. Po lekci spusť hotový projekt ze složky (`todo-api`, `moje-todo-app`, …) a porovnej ho s tím, co jsi psal.

---

## Řešení potíží

**Laboratoř hlásí „spusť kurz“.**  
Node, Express, TypeScript, Nest i C# se nespouští z `file://`. Otevři kurz z `http://127.0.0.1:8780/` po `dotnet run`.

**C# laboratoř hlásí, že chybí `dotnet`.**  
Nainstaluj .NET SDK 10 a ověř `dotnet --version`. První `dotnet run` studentského projektu může trvat déle, protože se stahují balíčky.

**Port 8780 je obsazený.**  
`dotnet run --urls http://127.0.0.1:8790` a otevři nový port.

**Nest nebo TypeScript nejde zkompilovat.**  
Ve složce `nest-todo-api` musí být `npm install` (tam je `typescript` i Nest balíčky).

**`better-sqlite3` padá.**  
SQL v laboratoři teď běží přes `Microsoft.Data.Sqlite` v Blazor hostu. `better-sqlite3` potřebuješ jen pro samostatné skripty v `todo-api` a `sql-lab`.

**Monaco se nenačte.**  
Editor se stahuje z CDN. Bez internetu zůstane slide, ale editor nenaběhne.

**Náhled Reactu je prázdný.**  
Podívej se do konzole laboratoře. Často chybí export komponenty nebo špatná cesta importu (`./components/Pozdrav`).

**Chci začít úkol znovu.**  
V laboratoři **Obnovit**. Smaže jen uložený stav daného projektu v tomto prohlížeči.

---

## Poznámky k bezpečnosti

Blazor host spouští kód, který napíšeš v editoru, na tomto počítači. Je určený pro výuku na vlastním stroji, ne jako veřejný hosting. Poslouchá jen na `127.0.0.1`.
