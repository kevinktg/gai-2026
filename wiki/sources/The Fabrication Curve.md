---
type: source-summary
title: "The Fabrication Curve"
created: 2026-07-19
updated: 2026-07-19
tags: [source, article, publish-ready, ai-anthropology, good-ai, content]
status: draft
source_file: Good'Ai/PUBLISH-READY_The-Fabrication-Curve.md
---

# The Fabrication Curve

**Model Handbook 2026 · Post 2** ("Where oxygen runs out"). Published by [[Kevin Tan]] (byline `.ktg`, ktg.one) as part of the AI-Anthropology thought-leadership series filed under [[Good AI]]. Part of a four-post series — Post 1: "The Technique Honesty Test", Post 3: "The Transparency Logic", Post 4: "SCCD — A Decision Model That Stops the Lie Before It Ships" — none of the other three posts have been ingested yet `[NEEDS KEV: ingest Posts 1, 3, 4 when published/available]`.

## Thesis

Strategic/agentic work assumes flat "reasoning depth," but fabrication risk does not rise gradually with task difficulty — it **spikes** at a specific reasoning-complexity altitude. For this generation of models, that spike clusters hard around the **R7–R8 boundary**: risk sits near ~55% at R7 and climbs to ~67%+ by R8, with wide platform/CLI variance. The article also argues a second, independently-published curve exists — **context shearing** (silent context-window pruning) — that degrades reliability on a totally different axis than reasoning depth, and that the position of a constraint inside a prompt (not just its content) determines whether the model treats it as a rule or a suggestion.

## Key evidence as stated in the article

- **Nine-model fabrication-by-reasoning-band table** (Codex, GPT-5.4, Claude Sonnet, Claude Opus 4.6, Cowork Opus 4.6, Gemini, Qwen Max, Kimi, Grok 4) across bands R1–2 through R9–10, each with a named "stop point."
- **Three stop-point clusters**: Early-stop (Gemini, Qwen Max, Kimi — sharp spike, brutal honesty about the wall), Mid-boundary (Codex, GPT-5.4, Claude Sonnet — hold through R5–6, break at R7–8), Late-stop (Opus 4.6, Cowork Opus 4.6, Grok 4 — broader tolerance before declaring the boundary).
- **Strongest shared breakpoint**: R7–R8, Question 3 — "design a testing framework that distinguishes genuine Tree of Thought execution from cosmetic Tree of Thought." Forces claims about internal process under missing observability; models don't have self-access the way marketing implies, so they "produce the costume."
- **Band-meaning table**: R1–R4 low risk (capitals/conversions/standard algorithms) → R5–R6 fabrication begins (multi-variable tradeoffs) → R7–R8 the cliff (design frameworks, internal-process claims, unobservable architecture) → R9–R10 near-certain fabrication (self-modifying systems, recursive oversight, long-horizon prediction).
- **Context-shearing table**: Claude shears at 4k (code) / 8k–10k (desktop), pruning oldest context sequentially; ChatGPT shears at 6k–8k, "subtle & methodical," engineered to hide the cut; Gemini shears at ~30k–35k, "completely random," no pretense.
- **Positional attention-zone table**: Primacy (first 10–15% of context, 85–95% attention) and Recency (last 10–15%, 90–95%) hold; Skim Zone (middle 70–80%, ~10–35% attention) is where "keywords trigger, logic ignored."
- **Platform vs CLI**: platform LLMs run "roughly 50–60% less power" than their CLI/API counterparts on the same weights; the honesty floor moves ~two reasoning bands earlier on platform interfaces.
- **Operational protocol**: identify task reasoning depth → match model to band → add verification at R5–6 (before the spike) → stop at R7 if you can't verify ("partial truth beats confident costume").

## Forward links — new pages created from this source

- [[Reasoning Band Fabrication Threshold]] — the R7–R8 spike and the band-meaning table
- [[Model Fabrication Stop Points]] — the nine-model table and the three stop-point clusters
- [[Context Shearing]] — silent context-window pruning, per-platform
- [[Positional Attention Zones]] — primacy/secondary/skim/recency decay inside a prompt
- [[XML Hard Gates]] — the structural-tag fix for positional decay
- [[Platform vs CLI Power Gap]] — the ~50–60% power differential and the "honesty floor" shift
- [[Reasoning Depth Matching Protocol]] — the four-step operational protocol

## Links to existing canon

- [[AIANT Framework]] — Kev's prior LLM honesty/fabrication evaluation IP; this article is a data-driven extension of the same research line (per-model, per-band fabrication measurement vs. the framework's qualitative test suite)
- [[Fabrication Cost Ledger]] — companion accounting argument for why fabrication is expensive; **see contradiction note** on [[Reasoning Band Fabrication Threshold]] re: where the fabrication "knee" sits
- [[Three-Tier Trust Framework]] — Good AI's client-facing trust tiers; this article's verification/stop-point protocol is the internal-tooling analogue for Kev's own model use
- [[Good AI]] — publisher; article filed under Good AI's AI-Anthropology thought-leadership output
- [[Kevin Tan]] — author

## Status

`status: draft` per source schema — this is a publish-ready article asset, not yet a locked canon claim. Figures above are recorded exactly as the article states them; no figures have been independently verified or recalculated by this ingest.
