# aspnet-todo-api

Ukázka k `index10.html`. Minimální ASP.NET Core API s `GET /health` a `GET/POST /todos`. Data drží v paměti, ať jde projekt spustit bez databáze.

## Lokálně

Potřebuješ [.NET SDK](https://dotnet.microsoft.com/) 10.

```bash
cd aspnet-todo-api
dotnet run
```

→ [http://127.0.0.1:5080/health](http://127.0.0.1:5080/health)  
→ [http://127.0.0.1:5080/todos](http://127.0.0.1:5080/todos)

```bash
curl -X POST http://127.0.0.1:5080/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Naučit se ASP.NET"}'
```

Port bere z `launchSettings.json`. Na Azure ho nastaví prostředí, proto Dockerfile používá `ASPNETCORE_URLS=http://+:8080`.

## Docker

```bash
docker build -t aspnet-todo-api:1.0.0 .
docker run --rm -p 8080:8080 aspnet-todo-api:1.0.0
```

→ [http://127.0.0.1:8080/health](http://127.0.0.1:8080/health)

## Azure

Soubor `deploy/azure.yml` říká cíl: resource group, image v ACR, port 8080 a `/health`. Stejný postup jako v lekci Azure: image do ACR, Container Apps, tajemství do Key Vault. Connection string sem nepatří.

Laboratoř v lekci umí C#, ASP.NET i Blazor spustit přes `dotnet run` v kořeni kurzu. Blazor ukázka je v `blazor-todo-app/`.
