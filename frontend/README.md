# FORMA storefront

Use Node 22.12+ or Node 20.19+. Run `npm ci` in this directory, then run
`npm run dev` and open http://localhost:3000. Vite forwards `/api` to
`https://forma-ys31.onrender.com` in development and preview. API writes require
`APP_ORIGIN` on the backend to match the storefront origin.

For local backend development, install dependencies in both directories and
start the backend from the repository root.

```sh
npm --prefix backend start
```

```sh
APP_ORIGIN=http://localhost:3000 npm --prefix backend start
```

Set `API_PROXY_TARGET=http://127.0.0.1:3001` in `frontend/.env.local`, then run
`npm --prefix frontend run dev`.

Run `npm run build` here to check types and generate `dist`. On the production
frontend host, proxy `/api/*` to `https://forma-ys31.onrender.com/api/*` on the
storefront origin and serve `index.html` for client routes. Set Render's
`APP_ORIGIN` to the public storefront origin. See [backend setup](../backend/README.md)
for database and checkout configuration.
