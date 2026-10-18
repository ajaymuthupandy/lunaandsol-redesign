# Luna & Sol

One-page redesign of [lunaandsol.id/class](https://lunaandsol.id/class): Next.js, Tailwind CSS v4, Montserrat and Poppins. It builds to a fully static site.

## Develop

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build   # static output in out/
```

Vercel detects Next.js and serves `out/` as static files. No server functions or image optimization are used.

## Content

- `src/data/classes.ts`, `pricing.ts` and `team.ts` hold all the page copy.
- Every booking button opens WhatsApp. The number is in `src/lib/wa.ts`.

## Images

Images are pre-sized WebP files in `public/images/`, about 680 KB in total. To re-download the originals and optimize them again:

```bash
node scripts/fetch-assets.mjs
node scripts/optimize-images.mjs
```

## Audit

`audit/ui-ux-audit.html` holds the UI/UX audit, with screenshots in `audit/screens/`. It is excluded from the deployment.
