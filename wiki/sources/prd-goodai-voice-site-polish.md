---
type: source-summary
title: "PRD — Good AI Voice Site Polish (goodai.au)"
created: 2026-07-06
updated: 2026-07-06
tags: [source, voice, website, goodai-au, frontend, launch, prd]
status: draft
source_file: prd-goodai-voice-site-polish.md
---

# PRD — Good AI Voice Site Polish (goodai.au)

Product-requirements / task spec for polishing the **Good AI Voice marketing website** (`goodai.au`, local path `D:\projects\sites\goodaivoice`, branch `polish/weekend-sprint`) to client-presentable standard. Structured as 7 user stories (GAV-001–GAV-007), each with acceptance criteria. Tracked in [[T-002]].

> [!warning] Status unknown
> [NEEDS KEV: is goodai.au now live / are GAV-001–007 done? If yes, this is a historical build record; if no, GAV-001–007 are live launch-blocking tasks.]

## Tech stack

- **Framework:** Next.js (React, TypeScript) — `npm run build` / `npm run dev`
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion (SmoothScroll, PageLoader, SectionTransition)
- **Key components:** `ChatbotWidget`, `StickyNav`, `ScrollProgress`, `BackToTop`, `CustomCursor`, `PhoneCTA`
- **Config:** `src/config/demo-phone.ts` — single source of truth for all `tel:` links
- Project has its own `CLAUDE.md` with full architecture/commands/brand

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

> [!contradiction] Conflict with [[goodai-design-system]]
> This PRD uses a different palette (`#0d223f` navy, teal, blue) and font stack (Playfair/Inter/Poppins) vs. the canonical brand system (`#202C59` navy, gold/red/paper, Fraunces/DM Sans/JetBrains Mono). [NEEDS KEV: which palette governs goodai.au?]

## The 7 launch-gate tasks

| # | Task | Description |
|---|---|---|
| GAV-001 | Build clean | `npm run build` passes with 0 errors/warnings |
| GAV-002 | Z-index scale | Replace `z-[*]` arbitrary values with standard `z-10/30/40/50` scale |
| GAV-003 | Mobile audit | 375px — no horizontal scroll, all text readable, all buttons tappable |
| GAV-004 | Animation jank | Fix Framer Motion jank / layout shift on load |
| GAV-005 | ChatbotWidget | Z-index + open/close UX (above all except PageLoader) |
| GAV-006 | Tel links | All `tel:` links match `demo-phone.ts` |
| GAV-007 | Final regression | Build verification + full scroll-through check |

## Connections

- [[T-002]] — gitask tracking all 7 GAV items
- [[goodai.au]] — the site itself
- [[goodai-design-system]] — brand canon (palette conflict flagged)
- [[Trillet]] — voice backend the site sells
- [[Launch Direction]] — goodai.au polish is a P2 gate
