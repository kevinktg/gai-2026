---
type: entity
entity_type: product
title: "goodai.au"
created: 2026-07-06
updated: 2026-07-06
tags: [website, goodai, entity, launch]
status: in-progress
aliases: ["goodai.au website", "the site"]
---

# goodai.au

Primary web presence for [[Good AI]]. P2 launch gate — must be client-presentable before public announce.

## Current state (2026-07-06)

Work tracked in [[prd-goodai-voice-site-polish]] (7 tasks: GAV-001 to GAV-007). Site exists but needs polish before P2 gate clears.

## Tech stack

- Next.js / Tailwind CSS / Framer Motion
- Single source of truth for tel: links: `demo-phone.ts`

## Brand tokens

> [!contradiction] Palette conflict — needs Kev decision
> PRD uses `#0d223f` navy, teal, blue (Playfair Display / Inter / Poppins).
> Canonical design system uses `#202C59` navy, gold, red, paper (Fraunces / DM Sans / JetBrains Mono).
> These differ. See [[goodai-design-system]] and [[prd-goodai-voice-site-polish]] for full context. **[NEEDS KEV]**

## P2 gate items blocking launch

Per [[prd-goodai-voice-site-polish]]:
- GAV-001 through GAV-007 (see source for task detail)

## Connections

- [[prd-goodai-voice-site-polish]] — the active work PRD
- [[goodai-design-system]] — canonical brand/design system
- [[Launch Direction]] — goodai.au is the P2 gate
- [[Good AI]] — the company
- [[Website Discovery Questionnaire Framework]] — the intake instrument whose destination is this site's discovery flow
