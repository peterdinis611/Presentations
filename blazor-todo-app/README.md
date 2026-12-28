# blazor-todo-app

Ukázka Blazoru k `index10.html`. Stránka úkolů běží jako Blazor Web App s interaktivním režimem Server. Kliknutí obsluhuje C# na serveru, prohlížeč jen kreslí výsledek.

## Lokálně

Potřebuješ [.NET SDK](https://dotnet.microsoft.com/) 10.

```bash
cd blazor-todo-app
dotnet run
```

→ [http://127.0.0.1:5090/](http://127.0.0.1:5090/)  
→ [http://127.0.0.1:5090/health](http://127.0.0.1:5090/health)

Úkoly drží `TodoStore` v paměti, stejně jako ASP.NET API. Restart smaže data.

## Co je kde

- `Components/Pages/Home.razor` — stránka, `@page "/"`, `@rendermode InteractiveServer`
- `Components/App.razor` — HTML obálka a `blazor.web.js`
- `Program.cs` — `AddRazorComponents` a `AddInteractiveServerComponents`

Bez `@rendermode InteractiveServer` by se stránka jen vykreslila a tlačítko by nic neudělalo.

## Docker a Azure

Image používá stejný ASP.NET runtime a port 8080 jako `aspnet-todo-api`.

```bash
docker build -t blazor-todo-app:1.0.0 .
docker run --rm -p 8080:8080 blazor-todo-app:1.0.0
```

`deploy/azure.yml` říká cíl: ACR, Container Apps, `target_port: 8080`, `/health`.
