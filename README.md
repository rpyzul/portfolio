# Arif Izzul - AI Product Builder Portfolio

**Live Site:** https://rifizul.xyz

Public portfolio showcasing three shipped products built from specification to production, led by Pundia as flagship product:

1. **Pundia (Flagship)** ([pundia.my.id](https://pundia.my.id)) - Offline-first Android bookkeeping app with press-and-hold voice entry (`PundiAssist`), React 19, TypeScript, Tailwind CSS v4, Capacitor 9 (4 custom Java plugins), Dexie/IndexedDB, user-owned Google Drive backup, and 143/143 Vitest checks across 20 suites (case study at `/work/pundia`, legacy redirect at `/pundia`).
2. **Sanding** ([sanding.web.id](https://sanding.web.id)) - Try-first 6-step digital wedding invitation platform with 10 curated mobile-first templates, Next.js, TypeScript, Prisma, Supabase, Midtrans checkout, and Playwright & Vitest verification (case study at `/work/sanding`).
3. **Wiro Rakindo** ([wirorakindo.com](https://wirorakindo.com)) - Interactive 3D B2B retail shelving storefront (5+ years operating, 700+ deliveries) built with React 19, TypeScript, Three.js, Tailwind CSS, a store space estimator, and a WhatsApp quotation flow (case study at `/work/wiro-rakindo`).

## Routes

- `/` - Editorial landing page with scroll hero, selected work, capabilities, system pillars, builder bio, and FAQ
- `/work` - Filterable archive of all shipped products
- `/work/[slug]` - Full case studies (`/work/pundia`, `/work/sanding`, `/work/wiro-rakindo`)
- `/pundia` - Redirect to `/work/pundia`
- `/about` - Background, timeline, working principles, and stack
- `/start` - Interactive project brief builder

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification Commands

- `npm run typecheck` - Run strict TypeScript validation
- `npm test` - Run Vitest content, brief builder, route metadata, and hygiene checks
- `npm run build` - Build Next.js production bundle
