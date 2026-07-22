# Furniture — Next.js Storefront

A TypeScript Next.js storefront with product listings, cart UI, Razorpay checkout integration, and Supabase for authentication and data.

## Tech Stack
- Next.js (App Router)
- TypeScript
- PostCSS / Global CSS
- Supabase (auth / DB)
- Razorpay (payments)
- Component primitives under `components/ui/`

## Quick Start
1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build and start

```bash
npm run build
npm start
```

If you use Yarn or pnpm, substitute the package manager accordingly.

## Environment
Create a `.env.local` file at the project root with the following variables (examples):

- `SUPABASE_URL` — your Supabase project URL
- `SUPABASE_KEY` — Supabase anon or service key
- `RAZORPAY_KEY_ID` — Razorpay key id
- `RAZORPAY_KEY_SECRET` — Razorpay key secret

Keep secrets out of source control and configure them in your deployment provider.

## Project Structure (high-level)
- `app/` — app-router routes, pages, and API routes (see `app/api/razorpay-order/route.ts`)
- `components/` — feature components and UI building blocks
- `components/ui/` — reusable UI primitives
- `lib/` — helpers and integrations (`lib/razorpay.ts`, `lib/supabase/`)
- `hooks/` — local React hooks
- `public/images/` — static assets

Key files:
- `app/layout.tsx` — global layout and providers
- `lib/cart-context.tsx` — cart state
- `lib/favorites-context.tsx` — favorites state
- `app/api/razorpay-order/route.ts` — server-side Razorpay order creation
- `lib/supabase/client.ts` — Supabase client helpers

## Razorpay & Checkout
- Server-side order creation: `app/api/razorpay-order/route.ts`.
- Client-side integration uses the public key; keep the secret server-side.

## Supabase
- Client/server helpers live in `lib/supabase/`.
- Configure `SUPABASE_URL` and `SUPABASE_KEY` in `.env.local` and in your hosting provider.

## Development Notes
- Prefer the primitives in `components/ui/` for consistent styling.
- Use the context providers in `lib/` for shared app state.

## Testing & Linting
- Check `package.json` scripts for available commands. Add tests and lint scripts as needed.

## Deployment
- Recommended: Vercel for Next.js (configure environment variables in the Vercel dashboard).
- Alternative hosts: Netlify, Cloudflare Pages, or a custom server — ensure serverless API compatibility.

## Contributing
- Fork the repo, create a feature branch, add changes and tests, then open a PR with a description of changes and env keys required.

## Contact
For questions about this repository, open an issue or contact the maintainer in the repo metadata.

---

Would you like me to expand any section (badges, scripts, examples, or CI config)?
