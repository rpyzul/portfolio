# Arif Izzul - AI Product Builder Portfolio

Public portfolio showcasing three shipped products built from specification to production:
1. **ReceiptLens** ([Live](https://receiptlens-seven.vercel.app)) - Multimodal AI receipt scanner with Supabase Auth & PostgreSQL RLS, model routing telemetry, and golden prompt evals.
2. **PageAudit AI** ([Live](https://pageaudit-ai-five.vercel.app/)) - Two-step SaaS conversion audit pipeline with SSRF defense and n8n-ready JSON webhooks.
3. **Pundia** ([Site](https://pundia.my.id)) - Offline-first Android bookkeeping and `PundiAssist` voice-assisted POS for small merchants (full case study at `/pundia`).

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification Commands

- `npm run typecheck` - Run strict TypeScript validation
- `npm test` - Run Vitest portfolio content and link integrity checks
- `npm run build` - Build Next.js production static bundle
