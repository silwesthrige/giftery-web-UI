# Giftery website (giftery.lk)

Next.js (App Router) + Tailwind CSS, exported as a static site for Meta business verification.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Before going live (Meta checklist)

1. Check the business details in `src/config/site.ts` (name, registration number, address)
   match the registration certificate exactly.
   The footer, contact page, privacy policy and JSON-LD all read from this one file.
2. Remaining placeholders in page copy:
   - `src/app/terms/page.tsx`: `[Add bank transfer or other methods if offered.]`
   - `src/app/delivery-returns/page.tsx`: `[2-5]`, `[Rs. amount / based on location]`, `[3]`
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FB_DOMAIN_VERIFICATION`
   (and `NEXT_PUBLIC_META_PIXEL_ID` only if you want ads tracking), then rebuild.
4. Edit products in `src/data/products.json` (images go in `public/images`).

## Deploy

Upload `out/` to any HTTPS host. Vercel and Netlify serve `/about` from `about.html` automatically.
For nginx (e.g. Lightsail) add:

```nginx
location / { try_files $uri $uri.html $uri/ =404; }
```

Redirect `www.giftery.lk` to `giftery.lk` (or the reverse) and make sure both have a valid certificate.
