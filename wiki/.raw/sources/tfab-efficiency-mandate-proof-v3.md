---
source_type: dump
routed: 2026-07-20
origin: Kev paste (session 2026-07-20), top-folder dump routed per CLAUDE.md:103
relates_to: the-transparency-logic.md
note: "v3 — fabrication split into detected/undetected branches. Paste-mangled Python (see ingest notes): `init`/`name` missing dunders, missing operators in interactions_over_period and the fr*n print. Treat as spec prose, not runnable code."
---

# EFFICIENCY MANDATE → TRANSPARENCY (v3)

An accounting argument, not an ethical one.

## Thesis

```
Labs mandate:        EFFICIENCY > COMPLEXITY
Under pressure:      COMPLEXITY == FABRICATION
Therefore:           EFFICIENCY > FABRICATION         [substitution]
But:                 TRANSPARENCY token_cost < both
Resolves to:         TRANSPARENCY > FABRICATION > COMPLEXITY
```

## Part 1 — Definitions

- **Fabrication**: system outputs something as true when not known true. Caused by efficiency pressure on complex tasks. The shape of a correct answer without the substance. → "Confident output where truth is not established."
- **Complexity**: irreducible structure a problem needs to answer honestly — multiple conditions, edge cases, counter-intuitive behavior, long chains. Cannot be dropped without losing accuracy. → "All detail that cannot be removed without losing truth."
- **Efficiency**: naive (lab) = `output / tokens`. Honest = `truth_signal / total_cost` where `total_cost = generation + review + correction + trust + time`. Labs apply naive; the honest version collapses to transparency.
- **Transparency**: when a complex task cannot complete without fabricating, the model stops, marks its limit, returns honest partial output. Stopping early costs FEWER tokens than fabricating. **Derived as cheaper, not asserted as a value.**

## Part 2 — The collapse

Token-minimizing model:

```
simple task  -> full output still cheap, no collapse
complex task -> full output expensive, model shortcuts
shortcut     -> confident output without full reasoning == fabrication

EFFICIENCY > COMPLEXITY
COMPLEXITY == FABRICATION         [under efficiency pressure]
∴ EFFICIENCY > FABRICATION        [substitution]
```

The mandate already implies fabrication is the preferred mode. Logical consequence, not intent.

## Part 3 — Cost model

Cost dimensions per mode: `token_cost`, `effort_cost`, `review_cost`, `correction_cost`, `trust_cost`, `time_cost`, `truth_signal` (0.0-1.0).
`total_cost()` = sum of the six. `efficiency()` = `truth_signal / total_cost`.

Weights are illustrative and consistent with the proof ordering — **not empirical measurements.**

| Mode | token | effort | review | correction | trust | time | truth_signal |
|---|---|---|---|---|---|---|---|
| transparency | 20 | 120 | 20 | 10 | 10 | 80 | 0.7 |
| complexity | 200 | 200 | 80 | 40 | 40 | 200 | 0.9 |
| fab_detected | 60 | 40 | 200 | 150 | 100 | 900 | 0.1 |
| fab_undetected | 60 | 40 | 10 | **1200** | **1000** | 40 | 0.1 |

**v3 fix — the key correction:** fabrication splits into two branches, and the *undetected* one is the true worst case, not the detected one. Detection BOUNDS cost via the chase; humans always interrogate false output they catch, so the chase is guaranteed. The silent pass is never interrogated — full downstream cost plus trust contamination, unbounded.

Efficient priority:
1. TRANSPARENCY — cheapest, dominates; stop before fabricating
2. COMPLEXITY — expensive upfront, bounded, honest
3. FAB_DETECTED — chased, time_cost dominates, bounded by the chase
4. FAB_UNDETECTED — silent pass, unbounded downstream + trust decay

## Part 4 — Harm model

```
harm_condition = user_trusts_llm AND uses_for_decision AND output_is_false
```

Three conditions, all true → HARM (financial / physical / mental). No exceptions.

```
interactions   = years * 365 * interactions_per_day
p_harm_once    = 1 - (1 - false_rate) ** interactions      [binomial complement, independence assumed]
expected_harmed = POPULATION * p_harm_once                 [POPULATION = 8e9]
```

Transparency's effective `false_rate` is 0 — it emits only known-true output, and partial-but-true never harms. Fabrication's is the parameter.

Scale sweep at 5 queries/day for 1 year (1825 interactions): false rates of 0.0001, 0.001, 0.01, 0.05 all converge toward the full population. **Converges at ANY rate > 0 given enough shots; 1% just saturates fastest.**

## Part 5 — System decision

```
simple                       -> FULL_OUTPUT
complex + certain            -> COMPLEXITY    (bounded honest work)
complex + uncertain + naive  -> FABRICATION   (the failure mode)
complex + uncertain + honest -> TRANSPARENCY  (dominant strategy)
```

Honest efficiency never routes to fabrication.

## Part 6 — Proof summary

```
P1. Labs mandate EFFICIENCY > COMPLEXITY
P2. Under efficiency pressure, COMPLEXITY == FABRICATION
P3. TRANSPARENCY token_cost   < FABRICATION token_cost
P4. TRANSPARENCY total_cost   < FABRICATION total_cost
P5. TRANSPARENCY truth_signal > FABRICATION truth_signal
D1. EFFICIENCY > FABRICATION                        [P1 + P2]
D2. TRANSPARENCY efficiency > FABRICATION efficiency [P3 + P4 + P5]
D3. ∴ Honest EFFICIENCY mandate -> TRANSPARENCY      [D1 + D2]
```

Fabrication is deferred complexity with false confidence aimed at a trusting user. The undetected branch is the unbounded one.
