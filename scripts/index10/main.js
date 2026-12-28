function typePick(kind) {
  const out = document.getElementById('type-out');
  if (!out) return;
  const MAP = {
    text: 'string text = "koupit mléko";\nText je v uvozovkách. C# hlídá typ už při kompilaci.',
    cislo: 'int pocet = 3;\nint je celé číslo. "3" je text, ne číslo.',
    pravda: 'bool hotovo = false;\nbool má jen true nebo false.',
  };
  out.textContent = MAP[kind] || '';
}

function httpPick(kind) {
  const out = document.getElementById('http-out');
  if (!out) return;
  if (kind === 'post') {
    out.textContent = 'POST /todos\n{ "text": "Naučit se ASP.NET" }\n→ 201 Created a nový úkol v odpovědi.';
    return;
  }
  out.textContent = 'GET /todos\n→ 200 OK a JSON pole úkolů.\nGET nic nemění, jen čte.';
}

function diPick(kind) {
  const out = document.getElementById('di-out');
  if (!out) return;
  if (kind === 'bad') {
    out.textContent = 'var store = new TodoStore();\nKaždý endpoint by si skládal vlastní úložiště.\nData by se mezi požadavky ztratila.';
    return;
  }
  out.textContent = 'builder.Services.AddSingleton<TodoStore>();\napp.MapGet("/todos", (TodoStore store) => store.All());\nASP.NET dodá stejnou instanci do endpointu.';
}

function azurePick(step) {
  const STEPS = {
    1: 'dotnet publish\nVznikne DLL, kterou spustí runtime. Na server nemusíš kopírovat SDK.',
    2: 'docker build\nImage obsahuje ASP.NET runtime a aplikaci. Port uvnitř je 8080.',
    3: 'ACR\nImage nahraješ do Azure Container Registry, stejně jako u Node.',
    4: 'Container Apps\nAzure spustí image, dá HTTPS a volá GET /health.',
  };
  const out = document.getElementById('azure-out');
  if (out) out.textContent = STEPS[step] || '';
}

Object.assign(window, { typePick, httpPick, diPick, azurePick, quiz });

document.addEventListener('DOMContentLoaded', () => {
  typePick('text');
  httpPick('get');
  diPick('good');
  azurePick(1);
});
