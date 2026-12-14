# FORMA storefront

Use Node 22.12+ or Node 20.19+. Install dependencies once in each directory
with `npm ci`. From the repository root, run these in separate terminals.

```sh
npm --prefix backend start
```

```sh
npm --prefix frontend run dev
```

Open http://localhost:3000/auth/sign-up to create a local account.
The Vite server forwards /api to 127.0.0.1 on port 3001. The API must be running
for the catalog and accounts to load.

Run `npm run build` here to check types and generate dist. Serve index.html for
client routes and proxy /api on the same origin. See ../backend/README.md for
database and checkout configuration.
