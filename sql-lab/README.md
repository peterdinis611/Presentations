# sql-lab — SQL v Node.js

SQLite příklady ke slajdům v `index5.html`: vztahy, JOIN, M:N, GROUP BY, transakce, cizí klíč.

## Spuštění

```bash
cd sql-lab
npm install
npm start
```

Soubor `shop.db` se při každém startu znovu vytvoří, ať je výstup stejný.

## Co uvidíš

1. `INNER JOIN` úkolů a uživatelů
2. `LEFT JOIN` — Eva bez úkolu zůstane ve výsledku
3. Štítky přes spojovací tabulku `todo_tags`
4. `COUNT` + `GROUP BY`
5. Transakce převodu mezi účty
6. Cizí klíč odmítne úkol s neexistujícím `user_id`
