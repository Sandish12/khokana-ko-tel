# Khokana Ko Tel

Static website with WhatsApp ordering (+977 9849277004). No build step, no paid services.

## Publish (GitHub Pages)
1. Upload these files to `main`.
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.
3. Expected address: https://sandish12.github.io/khokana-ko-tel/

## Add products
Upload a photo to the top folder, then add an entry in `products.js`.

## Technical decisions
- Plain HTML, CSS and JavaScript; product data kept in `products.js`.
- WhatsApp click-to-chat only. The website does not receive or process orders.
- `window.dataLayer` collects click events; no analytics service is connected.
- No product names, prices or claims are published until the owner confirms them.

## Status
Done: storefront, order and wholesale forms, SEO and sharing tags, local mobile and desktop tests.
Pending: deployment, live test on a real phone, product details and photos.

## Needed from the owner
- Product names, oil type, pack sizes, prices, stock
- Real product photos
- Our Story facts (who, where, since when, how the oil is made)
- Delivery areas, charges, payment methods
- Wholesale minimum, business address (for local search), food registration if any

Never commit customer information or passwords.
