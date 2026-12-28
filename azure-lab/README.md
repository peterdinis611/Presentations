# azure-lab

Ukázka k `index9.html`. Express API s `GET /health`, skutečnými balíčky **Azure SDK** (`@azure/identity`, `@azure/keyvault-secrets`, `@azure/storage-blob`), klientem `pg` pro Azure Database for PostgreSQL a soubory, které popisují nasazení na Azure.

Server i `npm run plan` fungují lokálně i bez účtu Azure — cloudové routy volají skutečné SDK klienty až na vyžádání a bez přihlášení vrátí srozumitelnou nápovědu.

## Použité balíčky

| Balíček | K čemu slouží |
|---------|---------------|
| `express` | HTTP server a routy (`/health`, `/identity`, `/files`, `/db/ping`) |
| `dotenv` | Načtení lokálního `.env` mimo git |
| `@azure/identity` | `DefaultAzureCredential` — Managed Identity v Azure, `az login` lokálně |
| `@azure/keyvault-secrets` | `SecretClient` pro čtení hesla k databázi z Key Vault |
| `@azure/storage-blob` | `BlobServiceClient` pro práci s bloby přes identitu bez `AccountKey` |
| `pg` | Připojení k Azure Database for PostgreSQL přes TLS |

## Lokálně

```bash
cd azure-lab
npm install
npm start
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

Endpointy:

- `GET /` — přehled konfigurace a použitých SDK balíčků
- `GET /health` — health check pro Container Apps ingress
- `GET /identity` — ověří získání tokenu přes `DefaultAzureCredential` (`az login` / Managed Identity)
- `GET /files` — vypíše bloby v `AZURE_STORAGE_CONTAINER` (`BlobServiceClient`)
- `POST /files` — nahraje blob (`{ "name": "poznamka.txt", "content": "ahoj" }`)
- `GET /db/ping` — načte heslo z Key Vault (`SecretClient`) nebo lokálního `.env` a otestuje PostgreSQL

Plán nasazení a test:

```bash
npm run plan
npm test
```

`npm run plan` ověří, že v `deploy/` není heslo ani client secret, a vypíše kroky: resource group → ACR → Container Apps → Key Vault.

## Soubory

| Soubor | K čemu je |
|--------|-----------|
| `server.js` | Express server a cloudové routy |
| `azure.js` | Klienti `@azure/identity`, `@azure/keyvault-secrets`, `@azure/storage-blob` a `pg` |
| `plan.js` | Kontrola tajemství a výpis plánu nasazení |
| `test.js` | Ověření SDK klientů, plánu i `/health` |
| `deploy/resource-group.yml` | Jméno skupiny a region `westeurope` |
| `deploy/acr.yml` | Registry, repository, tag |
| `deploy/container-app.yml` | Image, port 3000, veřejný ingress, `/health` |
| `deploy/database.yml` | PostgreSQL, databáze není veřejná |
| `deploy/keyvault.yml` | Jméno vaultu, secret a proměnná `DB_PASSWORD` |
| `deploy/dns.yml` | Vlastní jméno a managed certifikát |
| `deploy/scale.yml` | Minimum, maximum kopií a `/health` |
| `deploy/pipeline.yml` | Push do ACR po commitu, tag z gitu |
| `bicep/main.bicep` | Ukázka šablony, nic se z ní nespouští |
| `.github/workflows/deploy.yml` | Ukázka workflow bez client secret |

Heslo patří do Key Vault a lokálně do `.env`, ne do gitu. Client secret ani `AccountKey` v kódu nejsou — `DefaultAzureCredential` si v Azure vezme Managed Identity a lokálně přihlášení z `az login`.

## Docker

```bash
docker build -t todo-api:1.0.0 .
docker run --rm -p 3000:3000 -e AZURE_REGION=westeurope todo-api:1.0.0
```

Až budeš mít účet a Azure CLI, image nahraješ do ACR a spustíš v Container Apps. Po cvičení smaž resource group `rg-todo-lab`. Laboratoř v lekci cloud nespouští — kontroluje soubory v editoru.
