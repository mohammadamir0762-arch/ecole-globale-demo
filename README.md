# Ecole Globale home page – speed & SEO demo

Optimised rebuild of the www.ecoleglobale.com home page (Next.js 16, static export).
Assignment demo only, not the official website.

## Run
    npm install
    npm run build      # creates ./out
    npm start          # serves ./out on http://localhost:3000

## Deploy (Vercel)
    npx vercel --prod

## What was fixed
- Only the hero image loads eagerly; all other images are lazy (old site preloaded all 48).
- Cloudinary loader adds f_auto,q_auto,w_ (AVIF/WebP, right size) – lib/cloudinary-loader.js
- Width/height or aspect-ratio boxes on every image (CLS 0).
- Fonts self-hosted with next/font, one weight preloaded.
- No carousel/menu JavaScript: CSS scroll-snap and <details>.
- Correct canonical, og:image/twitter:image (no localhost), one H1, proper H2/H3 order.
- JSON-LD: School, WebSite, FAQPage.
- robots.txt with absolute sitemap URL; sitemap.xml.
- Alt text on every image.
