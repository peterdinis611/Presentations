# aws-lab

Ukázka k `index8.html`. Stejný Node server jako v DevOps lekci, plus soubory, které popisují nasazení na AWS. Nic tady nevolá skutečný účet AWS.

## Lokálně

```bash
cd aws-lab
npm start
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

Plán nasazení vypíšeš příkazem:

```bash
npm run plan
```

Skript zkontroluje, že v `deploy/` a `iam/` není heslo ani access key, a vypíše kroky: ECR → služba → RDS secret → ALB `/health`.

## Soubory

| Soubor | K čemu je |
|--------|-----------|
| `iam/deploy-policy.json` | Úzká IAM policy: push do ECR a čtení jednoho secretu |
| `deploy/ecr.yml` | Region, repository, tag image |
| `deploy/task.yml` | Image, port 3000, `/health` |
| `deploy/rds.yml` | PostgreSQL, jméno secretu, databáze není veřejná |
| `deploy/alb.yml` | HTTPS vstup a health check |
| `deploy/dns.yml` | Vlastní jméno a certifikát ACM |
| `deploy/alarm.yml` | CloudWatch alarm na zdravé cíle |
| `deploy/pipeline.yml` | Push do ECR po commitu, tag z gitu |
| `.github/workflows/deploy.yml` | Ukázka workflow bez access key |

Heslo k databázi patří do Secrets Manager a lokálně do `.env`, ne do gitu. `.env.example` ukazuje jen klíče.

## Docker

```bash
docker build -t todo-api:1.0.0 .
docker run --rm -p 3000:3000 -e AWS_REGION=eu-central-1 todo-api:1.0.0
```

Až budeš mít účet a AWS CLI, stejný image otaguješ URI z ECR a nahraješ. Laboratoř v lekci cloud nespouští — kontroluje soubory v editoru.
