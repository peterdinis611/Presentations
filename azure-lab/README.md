# azure-lab

Ukázka k `index9.html`. Node server s `GET /health` a soubory, které popisují nasazení na Azure. Nic tady nevolá skutečný účet Azure.

## Lokálně

```bash
cd azure-lab
npm start
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

Plán nasazení:

```bash
npm run plan
```

Skript ověří, že v `deploy/` není heslo ani client secret, a vypíše kroky: resource group → ACR → Container Apps → Key Vault.

## Soubory

| Soubor | K čemu je |
|--------|-----------|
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

Heslo patří do Key Vault a lokálně do `.env`, ne do gitu.

## Docker

```bash
docker build -t todo-api:1.0.0 .
docker run --rm -p 3000:3000 -e AZURE_REGION=westeurope todo-api:1.0.0
```

Až budeš mít účet a Azure CLI, image nahraješ do ACR a spustíš v Container Apps. Po cvičení smaž resource group `rg-todo-lab`. Laboratoř v lekci cloud nespouští — kontroluje soubory v editoru.
