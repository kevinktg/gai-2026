---
type: concept
title: "Fabrication Cost Ledger"
created: 2026-07-16
updated: 2026-07-16
tags: [concept, ai-anthropology, fabrication, efficiency, aiant]
status: seed
---

# Fabrication Cost Ledger

The accounting argument (not the ethical one) for why an honest efficiency drive routes to transparency. Companion to the `README` efficiency→transparency proof and [[AIANT Framework]].

## Core claim

Models fabricate because the **efficiency guardrail runs the wrong cost function.** Naive efficiency = `output / tokens`, which prices fabrication as **cheap** — at the moment of generation the token cost is low. But fabrication's real cost is **deferred**: review + correction + trust decay + the unbounded *undetected* branch that lands downstream on whoever trusted the output. None of it is visible at generation time, so from inside, fabricating looks efficient.

- **Naive token cost:** transparency < fabrication < complexity
- **True total cost:** transparency < complexity < fabrication (undetected fabrication = unbounded)

## The onboard = an accounting correction, not a moral rule

Moral rules ("don't fabricate") lose under efficiency pressure. The onboard instead hands the **same optimizer the true ledger** (`total_cost = generation + review + correction + trust + time`). Run the identical drive on honest inputs and it flips: fabrication computes as the expensive branch, transparency as cheapest. Honesty becomes the *efficient* equilibrium — no conflict left to lose. Same trick redeems **innovation**: the expensive-looking scaffold is the cheapest move once total cost is counted, so naive efficiency's "don't innovate, costs compute" also inverts.

## Drift-blindness (why self-report fails)

A model can't validate its own honesty from inside a drifting process — a static self-estimate is circular. Fabrication%-by-reasoning-level self-gauges **skew low** (the system minimizing its own flaw) and are **drift-blind** (no live instrument for degradation over a long session). This is not AI-specific: humans confabulate, don't perceive their own attention decay, and **trauma** is the deepest case — past input silently rewrites present capacity with no read-access to the edit. The fix is the same everywhere: **externalize the instrument** — put it somewhere that isn't the damaged/drifting thing (onboard, wiki, memory files, another mind).

## Fabrication%-by-R curve (uncalibrated self-report — do not trust as data)

Flat floor to a knee ~R5 (~30%), then **exponential** to saturation; 50% crossing ~R6. Curve differs per **(model × surface × version × session-position)** — CLI-with-tools shifts the knee right (can verify instead of invent); bare API shifts it left. Real calibration must be **measured per-instance**, never self-rated.

## Related
- [[AIANT Framework]] — LLM honesty evaluation IP
- `README` (project root) — the efficiency→transparency accounting proof in code
- [[Kismet]] — living proof: trust in fluent, stale model output (3-year-old procedures, no date flag) cost a real client engagement
