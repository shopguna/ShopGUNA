# ShopGUNA — Pastel Pink storefront + admin starter

This project keeps the original lightweight GUNA storefront structure and applies the supplied five-colour palette. It adds a Supabase-connected storefront catalogue, admin sign-in, product management, image uploads, variant labels, quantity stock fields and website inquiry/order records.

## Colour palette
- Lavender Blush `#FFE5EC`
- Pastel Pink `#FFB3C6`
- Pink Champagne `#FFC2D1`
- Light Pink `#FF8FAB`
- Watermelon `#FB6F92`

## Files
- `index.html`, `style.css`, `script.js`: customer storefront
- `admin.html`, `admin.css`, `admin.js`: private admin area
- `supabase-config.js`: public Supabase project URL and anon key placeholders
- `supabase-schema.sql`: database tables, row-level security and image bucket setup

## Setup (one-time)
1. Create a Supabase project on the free plan.
2. In Supabase > SQL Editor, run all of `supabase-schema.sql`.
3. In Supabase > Project Settings > API, copy the Project URL and `anon`/publishable key into `supabase-config.js`. Do not use the `service_role` secret in browser code.
4. In Supabase Authentication, create your own admin user. In that user's **App Metadata**, set `role` to `admin` (not User Metadata). The SQL policies check this server-verified claim. Sign out and sign in again after changing it so the refreshed token contains the role.
5. Deploy the project folder to Netlify. Storefront: `/`; admin: `/admin.html`.

## How it behaves
- Before Supabase is configured, the storefront uses the included demo products.
- After setup, published products from the database replace the demo catalogue.
- The admin page lets the admin create/edit/delete products, upload images to the `product-images` bucket, set stock, add variant names (one per line), and publish/unpublish items.
- When a visitor sends the Inquiry Bag to WhatsApp, the site attempts to save an order/inquiry record first. WhatsApp still handles the conversation and payment arrangements.
- Admin can review records and update statuses.

## Important limitations / next improvements
- This is an inquiry + WhatsApp ordering flow, not an online card-payment checkout.
- Stock is currently a quantity field managed by the admin; stock is not automatically decremented when a WhatsApp inquiry is sent. Confirmed-order stock deduction and variant-specific stock should be added when you decide the exact order-confirmation workflow.
- Product variants are currently saved as variant labels, not separately tracked SKU-level inventory. The stock field is per product.
- Add your real product photos, product prices and accurate business policies before publishing. Demo products and reviews are placeholders.
- The existing WhatsApp number is retained from the supplied code: 917374014310.

## Run locally
Open `index.html` for a quick preview, or serve the folder with `python -m http.server 8000`.
