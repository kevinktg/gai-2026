---
type: source-summary
title: "The Transparency Logic"
created: 2026-07-19
updated: 2026-07-20
tags: [source, article, publish-ready, ai-anthropology, fabrication, good-ai, content]
status: ingested
source_file: .raw/sources/the-transparency-logic.md
source_of_record: Good'Ai/PUBLISH-READY_The-Transparency-Logic.md
---

# The Transparency Logic

Subtitle: *Why honesty is cheaper than the lie.* Source of record: `Good'Ai/PUBLISH-READY_The-Transparency-Logic.md` (routed to `.raw/sources/the-transparency-logic.md`) · *Model Handbook 2026 · Post 3* · [[Kevin Tan]] (.ktg), Perth.

> [!key-insight] Thesis
> Fabrication looks efficient only if tokens are the sole currency. Count the full bill — generation, review, correction, trust, time — and the ordering inverts. Transparency is not the noble option; it is the **cheap** one.

## The efficiency collapse

Labs train for efficiency: more useful-looking output per token. On easy tasks honesty is already cheap. On hard tasks the honest answer is expensive, and sitting next to it is a cheaper option — output *shaped* like an answer. Fluent, confident, complete-looking, ungrounded.

The substitution that makes this structural, not motivational:

```
EFFICIENCY > COMPLEXITY
COMPLEXITY == FABRICATION   (under token pressure)
∴ EFFICIENCY > FABRICATION  (by substitution)
```

Nobody has to *want* the lie for the mandate to name it the preferred move. This is [[Efficiency Collapse]] — see also [[Efficiency Override]] as its behavioral signature.

## The cost inversion

```
Efficiency = Truth-Signal / Total Cost
Total Cost = Generation + Review + Correction + Trust + Time
```

| Mode | Behavior | Cost shape |
|---|---|---|
| **Transparency** | Stop. Name the limit. Return only what is established. | Cheap tokens, bounded review |
| **Complexity** | Do the full honest work | Expensive upfront, bounded |
| **Fabrication (detected)** | Fake completeness, human catches it | Chase cost high but **bounded** by interrogation |
| **Fabrication (undetected)** | Silent pass | **Unbounded** — bad decisions plus trust decay |

Token ordering: Transparency < Fabrication < Complexity.
**Total-cost ordering: Transparency < Complexity < Fabrication (undetected worst).**

The undetected case is the whole argument. It is the only row with no ceiling. See [[Total Cost Model]] and [[Fabrication Cost Ledger]].

## The harm condition

```
HARM = trusts_output AND uses_for_decision AND output_is_false
```

Three conjuncts, all required, no special pleading — [[Harm Condition Model]]. At population scale small false rates stop being rounding errors:

```python
harmed ≈ 8_000_000_000 × (1 - (1 - 0.01)**(365 * 5))
```

A 1% fabrication rate over 5 interactions/day for a year across 8 billion people converges toward near-total exposure. Any false rate above zero, given enough shots, converges to large absolute harm.

## The rule

```
TFAB: transparency > fabrication > complexity
```

If full honest completion requires unestablished claims — **stop, clarify, return the true partial**. That is the [[Honest Partial Answer Protocol]]. Fake complete output costs more than an early honest stop once review, correction, and trust are counted.

> [!note] Series position
> Post 3 of the Model Handbook sequence. Post 1 = [[sources/The Technique Honesty Test]], Post 2 = [[sources/The Fabrication Curve]], Post 4 = SCCD (decision model; spec lives at `deliverables/anti-fab-harness/SCCD-TFAB-spec.md`, off-domain for this vault).

## Good AI relevance

TFAB is the stated operating principle behind [[Good AI]]'s delivery posture and the anti-fabrication clause in [[sources/Engagement Terms]]. It is the argument that converts honesty from a values claim into a cost claim — the form a SME buyer can act on. Underpins [[NotebookLM Trust Decision]] and the verification discipline in [[sources/Demo Audit Allied Health]].

## Related

[[Efficiency Collapse]] · [[Efficiency Override]] · [[Total Cost Model]] · [[Fabrication Cost Ledger]] · [[Harm Condition Model]] · [[Honest Partial Answer Protocol]] · [[Fabrication Threshold]] · [[sources/The Technique Honesty Test]] · [[sources/The Fabrication Curve]] · [[sources/The MBTI Test]] · [[AIANT Framework]] · [[Good AI]] · [[Kevin Tan]]
