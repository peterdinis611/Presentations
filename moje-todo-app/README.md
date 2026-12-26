# Moje Todo app — lokální příklad z prezentace

Komplexnější Todo aplikace odpovídající slajdům v `index2.html`:

- **Redux** — přidání, dokončení, smazání, vyčištění hotových
- **Priorita** — nízká / střední / vysoká (barva levého okraje)
- **Filtry** — Vše / Aktivní / Hotové (lokální `useState` v `App`)
- **Statistiky** — progress bar, počty (selectory)
- **TypeScript** — typy, interface, `PayloadAction`

## Požadavky

- [Node.js](https://nodejs.org/) **18+** (doporučeno 20 LTS)

## Spuštění

```bash
cd moje-todo-app
npm install
npm run dev
```

→ **http://localhost:5173**

## Struktura

```text
src/
├── App.tsx                 # filtr (useState) + layout
├── components/
│   ├── TodoHeader.tsx      # statistiky + progress
│   ├── TodoForm.tsx        # text + priorita
│   ├── TodoFilter.tsx      # záložky filtru
│   └── TodoList.tsx        # seznam + akce
└── features/todos/
    ├── todoSlice.ts        # Redux reducers
    └── todoSelectors.ts    # statistiky, filtrPolozky
```

## Co vyzkoušet

1. Přidej úkol s různou prioritou.
2. Přepni filtr „Aktivní“ / „Hotové“.
3. Klikni na ✅ u položky — `prepni` v Reduxu.
4. Smaž položku tlačítkem × — `odeber`.
5. Po dokončení více úkolů — „Smazat dokončené“ (`vycistiHotove`).

## Příkazy

```bash
npm run build    # produkční build → dist/
npm run preview  # náhled buildu
```
