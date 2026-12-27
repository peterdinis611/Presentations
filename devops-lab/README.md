# devops-lab

Ukázka k `index7.html`. Malý Node server s `GET /health`, Dockerfile, nginx, Compose, cloudový cíl a GitHub Actions workflow. Podrobné nasazení na AWS je v `aws-lab/`, na Azure v `azure-lab/`.

## Lokálně bez Dockeru

```bash
cd devops-lab
npm start
```

→ [http://127.0.0.1:3000/health](http://127.0.0.1:3000/health)

## Docker

Potřebuješ nainstalovaný Docker.

```bash
cd devops-lab
docker build -t devops-lab .
docker run --rm -p 3000:3000 devops-lab
```

Nebo Compose (nginx + API + databáze `db`):

```bash
cp .env.example .env
docker compose up --build
```

→ [http://127.0.0.1/health](http://127.0.0.1/health)

nginx poslouchá port 80 a posílá provoz na službu `api`. Heslo k databázi ber z `.env`, ne z YAML v gitu. API se k databázi připojuje jménem služby `db`.

## Cloud

Soubor `deploy/cloud.yml` říká jen cíl: `aws` nebo `azure`, region, image a `/health`. Stejný Docker image může jít do AWS ECR i Azure ACR. Hesla patří do Secrets Manager nebo Key Vault, ne do gitu.

## CI

Soubor `.github/workflows/ci.yml` ukazuje minimální pipeline: Node 20, `npm test`, `docker build`.

Laboratoř v lekci Docker na tomto počítači nespouští. Kontrolní skript v editoru ověří, že Dockerfile, Compose a workflow obsahují povinné kroky. Skutečný `docker build` spusť tady ve složce, až bude Docker k dispozici.
