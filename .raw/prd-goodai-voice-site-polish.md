---
title: PRD — Good AI Voice Site Polish (goodai.au)
type: source-summary
tags:
  - source
  - voice
  - website
  - goodai-au
  - frontend
  - launch
  - prd
sources:
  - "[[sources/prd_good_ai]]"
  - "[[entities/goodai-au-site]]"
  - "[[sources/goodai-voice]]"
  - "[[sources/good-ai]]"
  - "[[goodai-design-system]]"
last_updated: 2026-07-04
status: draft
---

# PRD — Good AI Voice Site Polish (goodai.au)

**Raw:** `drive-pull/_keep-ingest/prd_good_ai.md` · ingested 2026-07-04 (first ingest of this file; it was staged in `_keep-ingest/` and never processed).
**What it is:** a product-requirements / task spec for polishing the **Good AI Voice marketing website** (`goodai.au`, local path `D:\projects\sites\goodaivoice`, branch `polish/weekend-sprint`) to client-presentable standard. Structured as 7 user stories (GAV-001 … GAV-007), each with acceptance criteria and a `passes: false` flag.

> ⚠️ **Recency flag (vault rule: source >1 month = legacy).** The PRD carries no explicit date, but it is a "weekend sprint" polish task and its `_keep-ingest/` siblings are Jan–Mar 2026 vintage. Treat the *task states below as lineage, not current truth.* [NEEDS KEV: is goodai.au now live / are GAV-001–007 done? If yes, this becomes a historical build record; if no, GAV-001–007 are live launch-blocking tasks.]

## Why it matters now

`goodai.au` is the **front door for the voice offer** — the site a Perth SME lands on before booking a demo call. [[wiki/projects/goodai-voice]] documents the *product* (Trillet platform, 6 MVP products, Darling Good / RoboKev lines) but nothing in the wiki captured the *marketing site build* itself until now. This is the missing piece between "the product exists" and "a prospect can see it."

## What it is built on (tech stack — new to the wiki)

- **Framework:** Next.js (React, TypeScript) — `npm run build` / `npm run dev`.
- **Styling:** Tailwind CSS (task GAV-002 is about normalising `z-[*]` arbitrary values to a standard `z-10 content / z-30 nav / z-40 overlays / z-50 preloader-cursor` scale).
- **Animation:** Framer Motion (SmoothScroll, PageLoader, SectionTransition components).
- **Components of note:** `ChatbotWidget` (must sit above all content except PageLoader), `StickyNav`, `ScrollProgress`, `BackToTop`, `CustomCursor`, `PhoneCTA`.
- **Config:** `src/config/demo-phone.ts` is the single source of truth for all `tel:` links (GAV-006). Section components: Hero, TrustBar, Problem, Benefits, HowItWorks, Pricing, CTA, Footer.
- Project has its own `CLAUDE.md` with full architecture/commands/brand.

## Brand tokens declared in this PRD

| Token | Value |
|---|---|
| Primary (navy) | `#0d223f` |
| Secondary (green/teal) | `#48d1a0` |
| Accent (blue) | `#2d82b7` |
| Background (off-white) | `#f5f7fa` |
| Heading font | Playfair Display |
| Body font | Inter |
| Titles | Poppins |

[NEEDS KEV: reconcile against [[goodai-design-system]] / [[wiki/sources/Untitled/goodai-brand-system]] — confirm these hex codes + the three-font stack are the canonical brand tokens, or whether the design-system page supersedes this site's palette.]

## The 7 launch-gate tasks (as of the PRD; states are lineage)

1. **GAV-001** — `npm run build` passes clean (0 errors/warnings). Gates all other work.
2. **GAV-002** — replace all `z-[*]` arbitrary Tailwind values with the standard scale.
3. **GAV-003** — mobile responsiveness audit at 375px (no horizontal scroll, all text readable, all buttons tappable) across every section.
4. **GAV-004** — fix Framer Motion animation jank / layout shift on load.
5. **GAV-005** — `ChatbotWidget` z-index + open/close UX (above everything except PageLoader).
6. **GAV-006** — all `tel:` links match `demo-phone.ts`.
7. **GAV-007** — final build verification + full scroll-through regression check.

## Connections

- **Product:** [[wiki/projects/goodai-voice]] — the platform/product this site sells.
- **Demo line:** the `tel:` links (GAV-006) should resolve to the live demo number **+61 8 7741 4191** (Darling Good) tracked in [[wiki/projects/goodai-voice]]. [NEEDS KEV: confirm `demo-phone.ts` matches this number.]
- **Brand:** [[goodai-design-system]], [[wiki/sources/Untitled/goodai-brand-system]].
- **Launch:** ties to [[wiki/concepts/launch-phases-july-2026]] — a client-presentable goodai.au is a precondition for the July launch front door.

## Open gaps carried from the source

- `[NEEDS KEV: current status of goodai.au — live or still in polish/weekend-sprint?]`
- `[NEEDS KEV: brand palette reconciliation with the canonical design system.]`
- `[NEEDS KEV: does demo-phone.ts carry +61 8 7741 4191?]`
- Raw source not yet relocated from `drive-pull/_keep-ingest/` to `sources/` per vault convention — flagged, not moved (filesystem blocks delete from the agent sandbox; move requires care).
