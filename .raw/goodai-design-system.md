---
title: "Source — Good'ai Design System (brand bible)"
type: source-summary
tags: [source, brand, design-system, good-ai, visual, voice]
sources: ["[[sources/readme]]", "[[sources/colors_and_type-css]]", "[[sources/skill]]", "[[sources/brand-review]]", "[[sources/good-ai]]"]
last_updated: 2026-06-01
status: canonical
---

# Source — Good'ai Design System

The brand bible for [[wiki/good-ai]], sitting at `assets/Good'AI Design System (1)/`. `colors_and_type.css` is the **source of truth** for tokens; `README.md` is the canon for look-and-feel and voice; `SKILL.md` lets the folder run as a Claude Code skill. This page is the wiki-side record of the source — the *rules* derived from it live in [[wiki/marketing/brand-review]]; what to install/buy to use it lives in [[wiki/marketing/brand-buys]].

## What it commits to

**Wordmark.** `Good'ai` — lowercase `ai`, **red apostrophe** (`#F4442E`). Never `GoodAI`, `Good AI`, or `goodai`. The standalone `g` mark is the icon. Both are black + brand red.

**The key principle.** Brutalist / direct-mail: a **warm-cream page** carrying **high-contrast coloured cards** (navy, gold, red, black fills with cream/white type), hard edges, flat "stamp" shadows. Colour the *cards*, never the whole background. One accent moment (usually the red CTA) per surface. White cards on cream read as "an unfinished draft" — avoid.

**The five core colours.**

| Token | Hex | Job |
|---|---|---|
| `--navy` | `#202C59` | Dark surfaces, headlines, dark card fills, links |
| `--ink` | `#111111` | Text, borders, hard edges |
| `--paper` | `#FFF0D0` | Page canvas — warm cream |
| `--gold` | `#F3A62A` | Coloured panels / blocks / sticker labels |
| `--red` | `#F4442E` | Primary CTA / shout accent |

Deeper steps: `--gold-deep #D98E1C`, `--red-deep #D8331F`, `--navy-deep #161E3D`, `--paper-deep #F6E2B8`. Success `#2E6E3E`, error `#D8331F`. Legacy aliases (`--orange*`→red, `--ocean*`→navy) kept so older files don't break — prefer the new names.

**Type system.** Display = **Fraunces** (local variable file, SOFT + WONK axes; italic + WONK is the emphasis lift, one phrase per surface). Body/UI = **DM Sans** (300–800). Eyebrows/mono/marquee = **JetBrains Mono** (UPPERCASE, `0.16em` tracking — the only place all-caps appears).

**Other tokens.** 4-pt spacing grid; sharp radii default (cards/buttons 0–8px, pills `999px` for chips/dots only — no pill buttons); **flat "stamp" shadow** (solid offset `3px 3px 0`, never a blur — the signature); 2px ink house border; Lucide-style stroke icons (no emoji-as-icon); easing `cubic-bezier(0.23,1,0.32,1)`, fades/slide-ups only.

**Voice (canon).** A *switched-on Aussie mate who gets business* — casual, warm, direct, like a tradie who understands systems. **"We"/"us", never "I".** Short sentences, sentence-case everywhere except the wordmark, contractions on, one question at a time. The vibe: *"Knock off early, spend time with the kids — we'll sort the boring stuff."*

**Forbidden.** Never say "AI", "artificial intelligence", "machine learning", "neural network" externally — say **automation / system / workflow / process** (audience is suspicious of tech hype). No corporate speak (leverage, synergy, optimize, utilize, streamline). No bullet lists in conversational copy. No emoji in product surfaces. No specific savings claims without scoping first.

**Imagery.** Warm, sunlit, real — Perth tradies, shopfronts, hands on tools, a laptop on a shop counter. No stock glass towers, no purple-gradient AI-art. (Imagery described but not supplied — UI kits use placeholder cards. [NEEDS KEV: source real Perth photography for launch — see [[wiki/marketing/brand-buys]].])

## Mission line (from the README header)

> "Using new tech and know-how to equip the willing, educate the ignorant and aid the weak — to raise up together as one, close the gap, reform positively and look past the violence; towards the stars."

Ties to the founder narrative in [[wiki/entities/kevin-tan]] and the ethos in [[purpose]].

## Connections

- [[wiki/marketing/brand-review]] — the severity-rated do/don't rules derived from this source; check assets against it before publish.
- [[wiki/marketing/brand-buys]] — Fraunces font install, Canva Pro, and the open imagery/photography procurement.
- [[wiki/marketing/CAMPAIGN-RUNDOWN]] — names this design system as "brand identity — complete."
- [[wiki/good-ai]] — the company this brand dresses.
- Assets on disk: wordmark/`g`-mark SVGs in `assets/`, UI kit in `ui_kits/web/`, component previews in `preview/`, deployed truth `Good'ai Brutalist Skill.html`.

## Contradictions

- None open. This source is the canonical brand; where any v1 marketing doc still uses the generic-SME-formal voice or `Good AI`/`GoodAI` spellings, **this source wins** (already flagged across `wiki/marketing/` in the 2026-05-31 log entry).
