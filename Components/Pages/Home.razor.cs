namespace Kurz.Components.Pages;

public partial class Home
{
    private sealed record LessonRow(
        int Number,
        string Group,
        string ElementId,
        string Href,
        string Title,
        string Summary,
        string Project);

    private static readonly LessonRow[] Lessons =
    [
        new(1, "Prohlížeč", "lekce-html", "index.html",
            "HTML, CSS & JavaScript pro začátečníky",
            "Formuláře, DOM, vizitka",
            "Úloha v dílně: vizitka"),
        new(2, "Prohlížeč", "lekce-react", "index2.html",
            "React, TypeScript, styly, Redux — moderní frontend",
            "Komponenty, stav, Todo aplikace",
            "moje-todo-app/"),
        new(3, "Server", "lekce-node", "index3.html",
            "Node.js, REST API a databáze",
            "Express, SQLite, async",
            "todo-api/"),
        new(4, "Server", "lekce-ts", "index4.html",
            "TypeScript — typy v JavaScriptu",
            "Typy, guardy, moduly",
            "Cvičení v dílně"),
        new(5, "Data", "lekce-sql", "index5.html",
            "SQL a NoSQL — databáze v Node.js",
            "JOIN, MongoDB, Redis",
            "sql-lab/, nosql-lab/"),
        new(6, "Server", "lekce-nest", "index6.html",
            "NestJS a SQL — strukturované API",
            "DTO, TypeORM, validace",
            "nest-todo-api/"),
        new(7, "Provoz", "lekce-devops", "index7.html",
            "DevOps — Git, Docker, nginx a cloud",
            "Git, Docker, nginx, CI",
            "devops-lab/"),
        new(8, "Cloud", "lekce-aws", "index8.html",
            "AWS — účet, kontejner, RDS a ALB",
            "ECR, ECS, RDS, ALB",
            "aws-lab/"),
        new(9, "Cloud", "lekce-azure", "index9.html",
            "Azure — resource group, Container Apps a Key Vault",
            "ACR, Container Apps, Key Vault",
            "azure-lab/"),
        new(10, ".NET", "lekce-blazor", "index10.html",
            "C#, ASP.NET a Blazor — API i UI na Azure",
            "API, komponenty, nasazení",
            "aspnet-todo-api/, blazor-todo-app/"),
    ];

    private static readonly string[] GroupOrder =
        ["Prohlížeč", "Server", "Data", "Provoz", "Cloud", ".NET"];

    private static string LessonTone(int number) =>
        number switch
        {
            1 => "pn-html",
            2 => "pn-js",
            3 => "pn-node",
            4 => "pn-ts",
            5 => "pn-db",
            6 => "pn-nest",
            7 => "pn-ops",
            8 => "pn-aws",
            9 => "pn-azure",
            10 => "pn-cs",
            _ => "pn-acc"
        };
}