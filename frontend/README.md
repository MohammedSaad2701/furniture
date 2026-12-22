# FORMA storefront

Use Node 22.12+ or Node 20.19+. Run `npm ci` in this directory, then run
`npm run dev` and open http://localhost:3000. Vite forwards `/api` to
`https://forma-ys31.onrender.com` in development and preview. API writes require
`APP_ORIGIN` on the backend to match the storefront origin.

For local backend development, install dependencies in both directories and
start the backend from the repository root.

```sh
APP_ORIGIN=http://localhost:3000 npm --prefix backend start
```

Set `API_PROXY_TARGET=http://127.0.0.1:3001` in `frontend/.env.local`, then run
`npm --prefix frontend run dev`.

Run `npm run build` here to check types and generate `dist`. Vercel uses
`frontend` as the project root. Its `vercel.json` forwards API requests to
Render and serves `index.html` for client routes. The Render backend defaults
to `https://forma-theta-weld.vercel.app` unless `APP_ORIGIN` overrides it.
