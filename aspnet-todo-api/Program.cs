var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<TodoStore>();

var app = builder.Build();

app.MapGet("/health", () => Results.Json(new { ok = true }));

app.MapGet("/todos", (TodoStore store) => store.All());

app.MapPost("/todos", (TodoStore store, TodoCreate input) =>
{
    if (string.IsNullOrWhiteSpace(input.Text))
    {
        return Results.BadRequest(new { error = "Text úkolu nesmí být prázdný." });
    }

    var created = store.Add(input.Text.Trim());
    return Results.Created("/todos/" + created.Id, created);
});

app.Run();

record Todo(int Id, string Text, bool Done);
record TodoCreate(string Text);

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
