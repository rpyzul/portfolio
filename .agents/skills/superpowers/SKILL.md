---
name: superpowers
description: >-
  Curated engineering discipline playbooks from obra/superpowers: brainstorming,
  writing-plans, executing-plans, systematic-debugging, test-driven-development,
  and verification-before-completion. Use for planning features, debugging hard
  or flaky issues, TDD on API/logic helpers, and enforcing evidence-based
  verification before claiming completion. Defers to repository AGENTS.md
  constitution and role ownership rules.
license: MIT
metadata:
  source: obra/superpowers (curated 6-playbook bundle)
---

# Superpowers (Curated Engineering Workflow)

This skill bundles the 6 core engineering discipline playbooks from `obra/superpowers` that complement repository governance without conflicting with local gates, Windows workflows, or multi-agent ownership rules.

## Conflict-Free Boundaries (Sanding Constitution Always Wins)
- **Pre-Coding Gate First:** Always satisfy `AGENTS.md` Gate 0 (`PRD.md`, `DESIGN.md`, `PROGRESS.md`) before invoking any planning or coding workflow.
- **Plan Location:** `writing-plans` writes feature/schema/template plans to `docs/plans/YYYY-MM-DD-<slug>.md` (per `AGENTS.md` Gate 2).
- **Verification Synergy:** `verification-before-completion` reinforces `AGENTS.md` Gate 1 (*Proof of Done*) and `.agents/skills/sanding-qa-verification/SKILL.md`. Never claim completion without fresh command output after the final edit.
- **Role Ownership:** Any parallel delegation must strictly obey `.agents/roles/README.md` file ownership boundaries.
- **Intentionally Excluded:** `using-superpowers` (avoids overriding local Pre-Coding Gate), `using-git-worktrees`, and `finishing-a-development-branch` (avoids Windows Prisma DLL lock and single-branch conflicts).

## Playbook Index (`playbooks/`)

Load and follow the matching playbook file when its trigger applies:

| Trigger / Situation | Playbook File | Role |
|---|---|---|
| Exploring requirements, trade-offs, or feature architecture before writing a plan | `playbooks/brainstorming/SKILL.md` | Structured design thinking before committing to an implementation plan |
| Creating a concrete, step-by-step plan in `docs/plans/YYYY-MM-DD-<slug>.md` | `playbooks/writing-plans/SKILL.md` | Clear tasks, exact file paths, verification steps |
| Executing an approved multi-step plan methodically | `playbooks/executing-plans/SKILL.md` | Batch execution with checkpoints and zero drift |
| Recurring bugs, flaky Playwright/Vitest tests, unexpected runtime/build errors | `playbooks/systematic-debugging/SKILL.md` | Root-cause-first debugging (no random shotgun edits) |
| Building or refactoring pure utilities, Zod schemas, API routes, payment/storage logic | `playbooks/test-driven-development/SKILL.md` | Red-Green-Refactor discipline with Vitest |
| Right before claiming ANY task, fix, or refactor is done | `playbooks/verification-before-completion/SKILL.md` | Evidence before assertions; pairs with `sanding-qa-verification` |

## Synergy With Other Active Skills
- **Planning UI / Templates:** Combine `brainstorming` + `writing-plans` with `ui-ux-pro-max` (research lookup) and `living-invitation-templates` (6 differentiators + 6-pillar dimensionality).
- **Debugging Flaky E2E Tests:** Combine `systematic-debugging` with `playwright` (`tests/e2e/*.spec.ts`).
- **Final Verification Gate:** Combine `verification-before-completion` with `sanding-qa-verification` (typecheck, build, lint, Vitest, Playwright mobile/desktop, visual screenshot check) and `antislop` (copy/comment hygiene).
