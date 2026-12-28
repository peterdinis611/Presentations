using BlazorTodoApp.Components;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();
builder.Services.AddSingleton<TodoStore>();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
}

app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseAntiforgery();

app.MapGet("/health", () => Results.Json(new { ok = true }));

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();

record Todo(int Id, string Text, bool Done);

sealed class TodoStore
{
    private readonly List<Todo> _items = new();
    private int _next = 1;

    public IReadOnlyList<Todo> All() => _items;

    public Todo Add(string text)
    {
        var item = new Todo(_next++, text, false);
        _items.Add(item);
        return item;
    }
}
