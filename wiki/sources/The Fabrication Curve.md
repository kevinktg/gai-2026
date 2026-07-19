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

Source of record: `Good'Ai/PUBLISH-READY_The-Fabrication-Curve.md` · *Model Handbook 2026, Post 2* · [[Kevin Tan]] (.ktg). Good AI thought-leadership content.

> Thesis: LLM fabrication risk does not drift up — it **spikes** at a specific reasoning altitude. For this model generation the [[Fabrication Threshold]] clusters hard at the **R7–R8 boundary**.

> [!note] Figures are the article's model
> All percentages/bands below are **as the article states them** (Kev's cross-model observations), not independently verified here.

## Core claims

- [[Fabrication Threshold]]: ~55% risk at R7, ~67%+ by R8 (platform/CLI variance). The strongest shared breakpoint is **R7–R8, Question 3** — "distinguish genuine vs cosmetic Tree of Thought" — because it forces claims about internal process under missing observability.
- Three model clusters: **early-stop** (Gemini, Qwen Max, Kimi), **mid-boundary** (Codex, GPT-5.4, Claude Sonnet), **late-stop** (Opus 4.6, Cowork Opus, Grok 4).
- [[Reasoning Bands]]: R1–R4 low risk → R5–R6 fabrication begins → R7–R8 spike/cliff → R9–R10 near-certain.
- [[Context Shearing]]: labs sell million-token windows, not million-token *fidelity*; silent pruning starts early and differs per platform.
- [[Positional Attention Zones]]: primacy/recency ~85–95% attention, the middle "skim zone" ~10–35% — a constraint buried mid-prompt is a suggestion, not a rule; fix with XML hard gates + token arbitrage.
- **Platform vs CLI:** platform LLMs run ~50–60% less "power" than CLI/API; the honesty floor moves ~two bands earlier on platform interfaces.

## Ties

Part of Kev's [[AIANT Framework]] honesty-evaluation IP; the cost side is the [[Fabrication Cost Ledger]]. Sibling posts: [[The Technique Honesty Test]] (Post 1), [[The Transparency Logic]] (Post 3).

## Related
[[Fabrication Threshold]] · [[Reasoning Bands]] · [[Context Shearing]] · [[Positional Attention Zones]] · [[AIANT Framework]] · [[Fabrication Cost Ledger]] · [[Good AI]] · [[Kevin Tan]]
