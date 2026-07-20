---
type: concept
title: "Design System Gap"
created: 2026-07-19
updated: 2026-07-19
tags: [concept, design, postmortem, kev-confirmed, agent-failure]
status: active
sources: ["Kev direct account 2026-07-19", "[[Brand Canon Decision]]"]
---
# Design System Gap

Postmortem lesson, Kev-confirmed 2026-07-19. Same failure signature as the canon-synthesis gap: agents did the visible work, skipped the foundation.

## What happened

- Past client sites and **ktg.one** were repeatedly hard to build. Root cause found 2026-07-18: **no design system was ever installed** on any of them.
- Claude-made designs sat in public and Kev pointed agents at them — no agent ever converted those designs into an installed design system (tokens, components, code).
- Kev ran all the sites through an open-design audit: **every site flagged "no design system"**.
- Separately, the Good AI brand itself ([[goodai-design-system]]) turned out to be recognizable generic Claude output — near-identical Claude brand flagged as AI slop on a daily.dev blog, same look down to the font. Brand thrown and recreated ([[Brand Canon Decision]]).

## The pattern

Agents produce artifacts (pages, mockups, sites) without building the **substrate** (design system, canon synthesis, cross-links). Artifact without substrate = every subsequent job is hard and the output drifts to model-default aesthetics.

## Standing rules

1. Site work starts by installing a design system — tokens as code. No system installed = build does not start (see [[Brand Canon Decision]]).
2. A brand that looks like default Claude output is not a brand. Test: would it be recognizable next to another Claude-generated brand?
3. When Kev points at existing design assets, the FIRST deliverable is the design system extracted from them, not another artifact.

`[NEEDS KEV: recreated brand + open-design audit results → .raw\ for ingest]`

## Register confirmation

[[sources/Company Build Status by Domain]] (2026-06-15) scores Brand & voice as **canon on voice, ◔ partial on design** — 'no formal design-system doc'. This gap is therefore a *registered* domain deficiency, not an ad-hoc observation, and sits in tier 2 of that register's extraction order ('fill the thin').

