# aws-lab

Ukázka k `index8.html`. Express API s `GET /health`, skutečnými balíčky **AWS SDK v3** (`@aws-sdk/client-sts`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-s3`), klientem `pg` pro RDS PostgreSQL a soubory, které popisují nasazení na AWS.

Server i `npm run plan` fungují lokálně i bez účtu AWS — cloudové routy volají skutečné SDK klienty až na vyžádání a bez přihlášení vrátí srozumitelnou nápovědu.

## Použité balíčky

| Balíček | K čemu slouží |
|---------|---------------|
| `express` | HTTP server a routy (`/health`, `/identity`, `/files`, `/db/ping`) |
| `dotenv` | Načtení lokálního `.env` mimo git |
| `@aws-sdk/client-sts` | Ověření IAM identity (`GetCallerIdentityCommand`) |
| `@aws-sdk/client-secrets-manager` | Čtení hesla k databázi (`GetSecretValueCommand`) |
| `@aws-sdk/client-s3` | Výpis a nahrávání objektů (`ListObjectsV2Command`, `PutObjectCommand`) |
| `pg` | Připojení k RDS PostgreSQL přes TLS |

## Lokálně

```bash
cd aws-lab
npm install
npm start
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

Endpointy:

- `GET /` — přehled konfigurace a použitých SDK balíčků
- `GET /health` — health check pro ALB / ECS / App Runner
- `GET /identity` — zavolá AWS STS `GetCallerIdentity` přes profil nebo IAM task roli
- `GET /files` — vypíše objekty z `S3_BUCKET` (`ListObjectsV2Command`)
- `POST /files` — nahraje objekt do S3 (`{ "key": "poznamka.txt", "content": "ahoj" }`)
- `GET /db/ping` — načte heslo z `DB_SECRET_NAME` (Secrets Manager) nebo lokálního `.env` a otestuje RDS PostgreSQL

Plán nasazení a test:

```bash
npm run plan
npm test
```

`npm run plan` zkontroluje, že v `deploy/` a `iam/` není heslo ani access key, a vypíše kroky: ECR → služba → RDS secret → ALB `/health`.

## Soubory

| Soubor | K čemu je |
|--------|-----------|
| `server.js` | Express server a cloudové routy |
| `aws.js` | Klienti `@aws-sdk/client-sts`, `client-secrets-manager`, `client-s3` a `pg` |
| `plan.js` | Kontrola tajemství a výpis plánu nasazení |
| `test.js` | Ověření SDK klientů, plánu i `/health` |
| `iam/deploy-policy.json` | Úzká IAM policy: push do ECR a čtení jednoho secretu |
| `deploy/ecr.yml` | Region, repository, tag image |
| `deploy/task.yml` | Image, port 3000, `/health` |
| `deploy/rds.yml` | PostgreSQL, jméno secretu, databáze není veřejná |
| `deploy/alb.yml` | HTTPS vstup a health check |
| `deploy/dns.yml` | Vlastní jméno a certifikát ACM |
| `deploy/alarm.yml` | CloudWatch alarm na zdravé cíle |
| `deploy/pipeline.yml` | Push do ECR po commitu, tag z gitu |
| `.github/workflows/deploy.yml` | Ukázka workflow bez access key |

Heslo k databázi patří do Secrets Manager a lokálně do `.env`, ne do gitu. `.env.example` ukazuje jen klíče. Access key v kódu nikdy není — AWS SDK si automaticky vezme profil z `~/.aws/credentials` nebo IAM task roli v ECS/App Runner.

## Docker

```bash
docker build -t todo-api:1.0.0 .
docker run --rm -p 3000:3000 -e AWS_REGION=eu-central-1 todo-api:1.0.0
```

Až budeš mít účet a AWS CLI, stejný image otaguješ URI z ECR a nahraješ. Laboratoř v lekci cloud nespouští — kontroluje soubory v editoru.
