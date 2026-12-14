# FORMA API

Run `npm ci`, then `npm start` from backend. Use `npm run dev` for automatic
restarts and `npm test` for integration tests. Open the storefront on port
3000. The API listens on 127.0.0.1 port 3001.

## MongoDB

Start MongoDB locally before starting the API. On this Mac the Homebrew
service is already installed. The default URI is
`mongodb://127.0.0.1:27017/forma_store`. To use another MongoDB instance,
copy .env.example to .env and change MONGODB_URI, including a database name.
Keep credentials in backend/.env only.

The products collection is seeded from products.json when empty. The accounts
collection holds password hashes, session digests, cart quantities and favorites.
Guest documents expire automatically. The orders and subscribers collections
hold order history and newsletter subscriptions. Tests create and remove
isolated databases on the local MongoDB instance.

Signup immediately signs in with email and password. No email is sent. Passwords
use salted scrypt hashes. The server stores session token digests and issues an
HTTP-only cookie for 14 days. Signing in combines the guest's cart and favorites
with the account's items. Signing out revokes the current session. Guest selections
expire with the session.

## Optional backend .env

- MONGODB_URI selects the database connection.
- PORT changes the API port. Update the Vite proxy to match.
- APP_ORIGIN sets the exact browser origin, including scheme and port.
- NODE_ENV=production enables secure cookies. Use HTTPS and set APP_ORIGIN.
- RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET enable checkout. Use test credentials for
  development. Both values belong in the backend environment.

Checkout requires login. Order totals are calculated from database prices in paise.
The callback verifies the checkout signature and records the payment ID.
Payment submitted does not establish capture or settlement. Verify capture with
the payment provider before fulfillment. No automatic fulfillment is configured.

## Sample catalog

Run `npm run seed` from backend to refresh the 32 sample products in MongoDB.
This replaces records matching sample IDs, including prices, and archives the
four retired accessory samples. Other IDs, accounts, and past orders are preserved.
Prices are in rupees. Each product has a display subcategory, material, colors,
size, and an array of filterable features. Promotional badges are separate.
