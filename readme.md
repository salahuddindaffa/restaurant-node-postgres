# Restaurant (Node.js + PostgreSQL)

Aplikasi CLI untuk menjalankan query SQL pada database restoran menggunakan driver `pg`.

## Tech Stack
- Node.js
- PostgreSQL
- pg (node-postgres)

## Cara Menjalankan
```bash
npm install
```

1. Buat database `RestaurantDB` di PostgreSQL.
2. Sesuaikan kredensial di `db/config.js`.
3. Jalankan setup & seed:
```bash
node db/setup.js
node db/seed.js
```
4. Jalankan query:
```bash
node app.js query-1   # query-1 s.d. query-5
```
