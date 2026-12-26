# nosql-lab — MongoDB a Redis v Node.js

Příklady ke slajdům v `index5.html`.

Mongo ukázka **nepotřebuje** nainstalovaný MongoDB server — `mongodb-memory-server` ho při startu spustí sám (první běh může stáhnout binárku).

Redis ukázka potřebuje Redis na `127.0.0.1:6379`.

## Spuštění

```bash
cd nosql-lab
npm install
npm start        # MongoDB CRUD
npm run redis    # Redis GET/SET/TTL
```

Volitelně vlastní Redis URL:

```bash
REDIS_URL=redis://127.0.0.1:6379 npm run redis
```

## Co uvidíš

**MongoDB:** `insertOne`, `find`, `findOne`, `$set`, `$push`, filtr podle položky v poli, `deleteOne`.

**Redis:** session jako JSON, cache s TTL, smazání klíče.
