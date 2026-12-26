# Oak Lyceum International School — website

React, Vite, TypeScript, Tailwind CSS, React Router, React Three Fiber + Drei, GSAP ScrollTrigger, Framer Motion, Lenis, React Hook Form and Zod.

## Requirements
Node.js **20.19 or newer** (22 LTS recommended) and npm.

## Run it
```bash
unzip oak-lyceum-website.zip
cd oak-lyceum-website
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/, write per-page HTML, sitemap, robots
npm run preview    # serve the production build
```

## Deploy to Vercel
1. Push the folder to a GitHub repository (or run `npx vercel` inside it).
2. Import it in Vercel. Framework: **Vite**. Build: `npm run build`. Output: `dist`.
3. Add the environment variables from `.env.example`. Set `VITE_SITE_URL` to the real domain.
4. Redeploy after changing any variable.

`vercel.json` handles clean URLs and client-side routing. If the domain is not oaklyceum.org, also update the JSON-LD block in `index.html`.

## Images
Everything in `public/images/` is an **original illustration, not a photograph**. To use real photos, add e.g. `public/images/library.jpg` and change `img()` in `src/lib/content.ts`, or point the individual entry at the new path. Export JPG/WebP about 1600px wide, under 300 KB. Update the `alt` texts (they say "Illustration") and the note on the Gallery page. Get consent before publishing photos of children. `scripts/generate-placeholders.mjs` overwrites the SVG placeholders only.

## Content
| What | Where |
|---|---|
| School facts, houses, sports, calendar, gallery, social links | `src/lib/content.ts` |
| Page titles and descriptions | `src/lib/seo.json` |
| Disclosures, privacy text, contact page | `src/pages/More.tsx` |
| Homepage, About, Academics, Admissions | `src/pages/` and `src/sections/` |
| Colours and type | `src/styles/index.css` |
| Logos (extracted as vectors from the supplied PDF) | `public/logos/` |

## Form submission
No form is connected yet. Until it is, the site says **"Not sent yet"** and offers a pre-filled email to admin@oaklyceum.org (a CV must be attached by hand).

1. Create an endpoint that accepts a `multipart/form-data` POST and returns a 2xx status (the school's own backend, or a form service that supports file uploads).
2. Copy `.env.example` to `.env.local` and set `VITE_ADMISSION_ENDPOINT`, `VITE_CONTACT_ENDPOINT`, `VITE_CAREER_ENDPOINT`.
3. Restart or redeploy, then submit a test entry and confirm it arrives.

The server must re-validate every field, limit CV type and size, scan uploads, add spam protection and allow your domain via CORS. Never put secret keys in `VITE_` variables. These forms collect children's personal data, so have the school review consent, retention and the privacy page.

## Measured quality (local production build, homepage)
Lighthouse on a test machine **without a graphics card**: mobile performance 83, desktop 69; accessibility, best practices and SEO 100. The 90+ performance target was **not met** in this setup. The 3D scene was drawn in software, which inflates blocking time; re-measure on the deployed site. If it is still low, delay or simplify the tree in `src/sections/home/Hero.tsx` and `src/components/three/OakTree.tsx`.

See `CONTENT-VERIFICATION.md` before going live.
