# Arif Izzul - AI Product Builder Portfolio

**Live Portfolio:** https://portfolio-pied-three-12.vercel.app/

Public portfolio showcasing three shipped products built from specification to production, led by Pundia as flagship product:
1. **Pundia (Flagship)** ([Site](https://pundia.my.id)) - Offline-first Android bookkeeping and `PundiAssist` voice-assisted POS built with React 19, Capacitor 9 (4 custom Java plugins), verified Google Drive OAuth backup, and 143 automated tests across 20 Vitest suites (full case study at `/pundia`).
2. **ReceiptLens** ([Live](https://receiptlens-seven.vercel.app)) - Multimodal AI receipt scanner with Supabase Auth & PostgreSQL RLS, model routing telemetry, and golden prompt evals (`5/5`).
3. **PageAudit AI** ([Live](https://pageaudit-ai-five.vercel.app/)) - Two-step SaaS conversion audit pipeline with SSRF defense and n8n-ready JSON webhooks (`3/3` live eval).

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification Commands

- `npm run typecheck` - Run strict TypeScript validation
- `npm test` - Run Vitest portfolio order, link, and content integrity checks
- `npm run build` - Build Next.js production static bundle
