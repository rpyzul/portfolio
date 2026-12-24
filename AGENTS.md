---
description: Workspace constitution, locked portfolio facts, conditional skill routing, and zero-tolerance verification gates for Arif Izzul's portfolio (rifizul.xyz).
---

# Portfolio Workspace Constitution (`AGENTS.md`)

All audits, code changes, UI polish, copy edits, and QA checks on this repository (`https://rifizul.xyz`) MUST follow this constitution and its conditional skill routing rules.

---

## 1. Locked Identity & Factual Guardrails (Anti-Fabrication)

- **Owner & Role:** Arif Izzul (`Product Designer`), based in Indonesia (`UTC+7`), open to global remote roles and focused MVP builds. Background: UI/UX design (`2022-2025`) + B2B retail supply operations. AI is a working tool, not the headline.
- **Canonical Domain & Contact:** `https://rifizul.xyz`, email `arifizzulmujahid@gmail.com`, verified profiles in `src/data/projects.ts` (`LinkedIn`, `Upwork`, `Contra`, `X`, `GitHub`).
- **3 Locked Flagship Projects (Do Not Invent Extra Projects or Fake Metrics):**
  1. **Pundia** (`https://pundia.my.id`, `/work/pundia` + `/pundia` redirect): Offline-first Android bookkeeping app (`React 19`, `TypeScript`, `Tailwind CSS v4`, `Capacitor 9`, `Dexie/IndexedDB`, 4 custom Java plugins, `143/143` Vitest across 20 suites, private beta tested with real shop owners via WhatsApp).
  2. **Sanding** (`https://sanding.web.id`, `/work/sanding`): 6-step try-first digital wedding invitation platform (`Next.js`, `TypeScript`, `Prisma`, `Supabase`, `Midtrans`, `Playwright & Vitest`, 10 curated mobile-first templates).
  3. **Wiro Rakindo** (`https://wirorakindo.com`, `/work/wiro-rakindo`): Interactive 3D B2B retail shelving storefront (`React 19`, `TypeScript`, `Three.js`, `Tailwind CSS`, space estimator, WhatsApp quotation flow, `5+ years` operating, `700+ deliveries`).
- **Zero Fabrication:** Never invent fake testimonials, fake client logos, unverified revenue numbers, or placeholder stats.
- **Language:** Crisp, direct, natural global English across all UI copy, metadata, README, and Conventional Commits. Zero AI-slop clichés, zero decorative emojis, zero filler hype.

---

## 2. Locked Visual Direction & Performance Guardrails

- **Visual System:** Dark editorial gallery palette (`#050505` obsidian canvas, `#F4F1EA` warm paper contrast, `#D4A955` brass accent), self-hosted `@fontsource` fonts (`Barlow Condensed`, `Inter`, `JetBrains Mono`) — never replace self-hosted fonts with `next/font/google` network fetches.
- **Framing & Media:** Project screenshots must stay sharp, properly aspect-framed without clipping logos/headings, and preserve intentional grayscale-to-color hover polish while remaining clear and legible on touch devices.
- **Motion & Scroll:** GPU-composited properties (`transform`, `opacity`) only, zero scroll traps, zero layout-thrashing rAF loops, full respect for `prefers-reduced-motion: reduce`.
- **Routes Covered:** `/`, `/work`, `/work/pundia`, `/work/sanding`, `/work/wiro-rakindo`, `/pundia` (redirect), `/about`, `/start`, plus `error.tsx`.

---

## 3. Conditional Skill Routing & Conflict Resolution (Zero Overlap)

Skills are installed globally in OpenCode (`~/.config/opencode/skills/<skill>/SKILL.md`) and load **conditionally** based on the surface you touch. Follow this strict authority hierarchy:

1. **Highest Authority (Always Wins):** This `AGENTS.md` and verified factual data in `src/data/projects.ts`. No general skill may override locked brand colors, self-hosted fonts, or factual project details.
2. **Conditional Routing Table:**

| Work Surface / Task | Required Conditional Skill(s) to Load |
| :--- | :--- |
| Debugging bugs, regressions, planning multi-step fixes, writing tests, or final completion claims | `superpowers` skill (`playbooks/systematic-debugging/SKILL.md`, `playbooks/test-driven-development/SKILL.md`, `playbooks/writing-plans/SKILL.md`, `playbooks/executing-plans/SKILL.md`, `playbooks/verification-before-completion/SKILL.md`) |
| Visual hierarchy, layout craft, motion polish, UI critique, or design audit | `impeccable` skill |
| Any UI, web page, copywriting, mobile layout, accessibility, contrast, or code comment audit/edit | `antislop` skill + matching module(s): `antislop-ui`, `antislop-copywriting`, `antislop-human` (includes `contrast-check.py`), `antislop-layoutmobile`, `antislop-code`. *(Default mode for unattended cloud audits: apply `during` on edits and full `after` audit on verification; skip for pure non-UI/test-only work except `antislop-code`.)* |
| React 19 / Next.js 15 performance, bundle size, Server/Client boundaries, hydration, scroll/rAF re-renders | `react-best-practices` skill |
| Web motion, animation choreography, gestures, or mobile-native touch polish | `animate`, `choreograph`, `gestures`, `apple-design`, `emil-design-eng`, `mobile-native` (as applicable) |
| Animation review/audit, jank, interruption bugs, layout shift, or worst-case UI data | `review-animations` (explicit invocation), `improve-animations`, `animation-performance`, `interrupt-ui`, `fix-layout-shift`, `break-ui` |
| UI reference research, variant exploration, or frontend library selection | `ui-research`, `prototype` (explicit), `pick-ui-library` (explicit), `animation-vocabulary`, `ask-emil` (explicit router) |

---

## 4. Zero-Tolerance Verification Gates (Proof of Done)

Never claim an audit or fix is complete without fresh command & browser evidence:

1. **Static & Automated Checks:**
   - `npm run typecheck` (`0` errors)
   - `npm test` (`100%` pass; strengthen tests for any bug fixed, never weaken or delete tests to make them pass)
   - `npm run build` (`100%` clean production build, all static routes green)
2. **Cross-Device & Real-Touch Browser QA:**
   - Verify production build (`npm run build` + `npm run start`) across **4 viewports**:
     - Mobile Small (`360x800`, touch enabled)
     - Mobile Standard (`390x844`, touch enabled)
     - Tablet (`768x1024`, touch enabled)
     - Desktop (`1440x900`)
   - Verify all routes (`/`, `/work`, `/work/pundia`, `/work/sanding`, `/work/wiro-rakindo`, `/pundia`, `/about`, `/start`) and interactive flows (`LayeredDeck` scroll, `SplitMenuDrawer` open/close/Escape/focus, `WorkFilterGrid`, `FaqAccordion`, `ProjectBriefBuilder`, `CopyEmailButton`, external links).
   - Required thresholds: `0 console.error`, `0 pageerror`, `0` unexpected `4xx`/`5xx` requests, `0` broken images (`naturalWidth > 0`), `0px` horizontal overflow (`scrollWidth <= clientWidth`), interactive tap targets `>= 44x44px` on mobile, and inspected desktop + mobile screenshots.
3. **Skill Compliance Proof:**
   - Report which conditional skills from `~/.config/opencode/skills/` were loaded for each area, including `antislop` Delivery Gate / contrast verification results and `superpowers` fresh verification evidence.
4. **Git Hygiene & Safety:**
   - Conventional Commits in English (`fix(...)`, `refactor(...)`, `style(...)`, `test(...)`, `chore(...)`).
   - Never commit `.env*`, build outputs, or debug dumps.
   - During unattended/cloud audits, NEVER push directly to `main`; always push to a dedicated feature/audit branch and open/prepare a Pull Request targeting `main`.
