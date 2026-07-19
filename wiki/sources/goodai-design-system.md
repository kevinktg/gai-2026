---
type: source-summary
title: "Source — Good'ai Design System (brand bible)"
created: 2026-07-06
updated: 2026-07-06
tags: [source, brand, design-system, good-ai, visual, voice]
status: superseded
source_file: goodai-design-system.md
---

# Source — Good'ai Design System

> [!stale] SUPERSEDED as canon — brand thrown out (Kev, 2026-07-19)
> This aesthetic (navy/gold/red/cream, Fraunces) turned out to be recognizable generic Claude output — a near-identical Claude-made brand was flagged as AI slop on a daily.dev blog. Brand recreated; new system pending ingest ([[NEEDS-KEV Register]]). Page retained as historical source only.

The brand bible for [[Good AI]], sitting at `assets/Good'AI Design System (1)/`. `colors_and_type.css` is the **source of truth** for tokens; `README.md` is the canon for look-and-feel and voice; `SKILL.md` lets the folder run as a Claude Code skill. Rules derived from this source live in [[Brand System]]; the company entity using it: [[Good AI]].

## What it commits to

**Wordmark.** `Good'ai` — lowercase `ai`, **red apostrophe** (`#F4442E`). Never `GoodAI`, `Good AI`, or `goodai`. The standalone `g` mark is the icon. Both are black + brand red.

**The key principle.** Brutalist / direct-mail: a **warm-cream page** carrying **high-contrast coloured cards** (navy, gold, red, black fills with cream/white type), hard edges, flat "stamp" shadows. Colour the *cards*, never the whole background. One accent moment (usually the red CTA) per surface.

**The five core colours.**

| Token | Hex | Job |
|---|---|---|
| `--navy` | `#202C59` | Dark surfaces, headlines, dark card fills, links |
| `--ink` | `#111111` | Text, borders, hard edges |
| `--paper` | `#FFF0D0` | Page canvas — warm cream |
| `--gold` | `#F3A62A` | Coloured panels / blocks / sticker labels |
| `--red` | `#F4442E` | Primary CTA / shout accent |

Deeper steps: `--gold-deep #D98E1C`, `--red-deep #D8331F`, `--navy-deep #161E3D`, `--paper-deep #F6E2B8`. Success `#2E6E3E`, error `#D8331F`. Legacy aliases (`--orange*`→red, `--ocean*`→navy) kept for backward compatibility.

**Type system.** Display = **Fraunces** (local variable file, SOFT + WONK axes; italic + WONK is the emphasis lift, one phrase per surface). Body/UI = **DM Sans** (300–800). Eyebrows/mono/marquee = **JetBrains Mono** (UPPERCASE, `0.16em` tracking — the only place all-caps appears).

**Other tokens.** 4-pt spacing grid; sharp radii default (cards/buttons 0–8px, pills `999px` for chips/dots only — no pill buttons); **flat "stamp" shadow** (solid offset `3px 3px 0`, never a blur — the signature); 2px ink house border; Lucide-style stroke icons; easing `cubic-bezier(0.23,1,0.32,1)`, fades/slide-ups only.

**Voice (canon).** A *switched-on Aussie mate who gets business* — casual, warm, direct. **"We"/"us", never "I".** Short sentences, sentence-case everywhere except the wordmark, contractions on, one question at a time. Vibe: *"Knock off early, spend time with the kids — we'll sort the boring stuff."*

**Forbidden externally.** Never say "AI", "artificial intelligence", "machine learning", "neural network" — say **automation / system / workflow / process**. No corporate speak. No bullet lists in conversational copy. No emoji in product surfaces. No specific savings claims without scoping first.

**Imagery.** Warm, sunlit, real — Perth tradies, shopfronts, hands on tools, a laptop on a shop counter. No stock glass towers, no purple-gradient AI-art.

> [!note] Conflict with [[prd-goodai-voice-site-polish]]
> PRD declares `#0d223f` (navy), `#48d1a0` (green/teal), `#2d82b7` (blue) for goodai.au — different palette than the canonical `#202C59` navy + gold/red/paper system. [NEEDS KEV: confirm which palette governs goodai.au — design-system canon or site-specific voice palette.]

## Mission line

> "Using new tech and know-how to equip the willing, educate the ignorant and aid the weak — to raise up together as one, close the gap, reform positively and look past the violence; towards the stars."

Ties to [[Kevin Tan]] (founder narrative) and the company ethos.

## Connections

- [[Brand System]] — concept page distilling the do/don't rules
- [[Good AI]] — the company this brand dresses
- [[prd-goodai-voice-site-polish]] — site PRD references this source; palette conflict noted
- [[goodai-brand-system]] — companion source (brutalist v2 HTML variant)
