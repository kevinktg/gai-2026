---
type: source-summary
title: "The Transparency Logic"
created: 2026-07-19
updated: 2026-07-19
tags: [source, article, publish-ready, ai-anthropology, good-ai, content]
status: draft
source_file: Good'Ai/PUBLISH-READY_The-Transparency-Logic.md
---

# Source: The Transparency Logic

**Subtitle:** "Why honesty is cheaper than the lie"
**Series:** Model Handbook 2026 · Post 3 (Post 1: "The Technique Honesty Test" → [[sources/The Technique Honesty Test]]; Post 2: "The Fabrication Curve" → [[sources/The Fabrication Curve]]; Post 4: "SCCD — A Decision Model That Stops the Lie Before It Ships," not yet published/ingested `[NEEDS KEV: ingest Post 4 when available]`)
**Byline:** *.ktg* / Perth — published under [[Good AI]]'s AI-Anthropology content line, author [[Kevin Tan]]
**Status:** Publish-ready article, audit **pending** per `Good'Ai/VERIFICATION-LEDGER.md` item 5 (tracked in [[T-006]]): "84 lines. Contains a math block (8B × (1-(1-0.01)^(365×5))) — check whether inputs are asserted or derived; derivation = M, asserted rates = E." This ingest records the article's claims as stated; it does not resolve that audit.

## Thesis

Labs optimize for a naive efficiency metric — useful-looking output per token. On hard tasks the honest (complex) answer is expensive, and next to it sits a cheaper-*looking* option: fabrication — fluent, confident, complete-looking, ungrounded. Counted in tokens alone, fabrication looks efficient. Counted in **total cost** (generation + review + correction + trust decay + time), the ordering inverts: transparency — stopping at the limit, naming it, returning only the established partial answer — is the cheapest mode once the deferred costs of fabrication are priced in. The article frames this as an accounting argument, not a moral one: "Not noble. Cheaper."

## The efficiency collapse

Stated as a syllogism that holds under token-pressure conditions:

```
EFFICIENCY > COMPLEXITY
COMPLEXITY == FABRICATION   (under token pressure)
∴ EFFICIENCY > FABRICATION  (by substitution)
```

"Nobody has to *want* the lie for the mandate to name it as the preferred move." → new concept: [[Efficiency Collapse]].

## The cost-shape flip

```
Efficiency = Truth-Signal / Total Cost
Total Cost = Generation + Review + Correction + Trust + Time
```

| Mode | What it does | Cost shape |
|---|---|---|
| Transparency | Stop. Name the limit. Return only what is established. | Cheap tokens + bounded review |
| Complexity | Do the full honest work | Expensive upfront, bounded |
| Fabrication (detected) | Fake completeness; human catches it | Chase cost high, but bounded by interrogation |
| Fabrication (undetected) | Silent pass | Unbounded downstream: bad decisions + trust decay |

Token ordering: Transparency < Fabrication < Complexity. Total-cost ordering: **Transparency < Complexity < Fabrication (undetected worst)**. This is the same inversion already on the books in [[Fabrication Cost Ledger]] ("naive token cost" vs "true total cost") — this article is the publish-ready restatement of that accounting argument, with the cost-shape table as new material. See new concept: [[Efficiency Collapse]] (folds the equation and table together with the syllogism above).

## The harm condition

```
HARM = trusts_output AND uses_for_decision AND output_is_false
```

All three true → harm, "no special pleading." The article then runs an illustrative population-scale calculation:

```python
harmed ≈ 8,000,000,000 × (1 - (1 - 0.01)^(365 × 5))
```

i.e. an assumed 1% fabrication rate, 5 interactions/day, over 1 year, at 8 billion people. **Evidence note:** the 1% rate, 5×/day, and 8B population are stated as an illustrative scenario, not sourced to a measured fabrication rate — per the verification ledger this is exactly the "asserted vs. derived" distinction still open under [[T-006]]. The *logic* (any false rate > 0, run enough times, converges to large absolute harm) is self-contained/reproducible (M-class); the specific 1% input is unverified (E-class, no receipt on disk as of this ingest). New concept: [[Harm Condition Model]].

## The rule (TFAB)

```
TFAB: transparency > fabrication > complexity
```

"If full honest completion requires unestablished claims, **stop.** Clarify. Return partial truth." This names the same ordering [[AIANT Framework]] states as its core thesis ("Transparency > Fabrication > Complexity") — this article is the publish-ready articulation of that same rule, with the added operational instruction (stop/clarify/return-partial) that AIANT's page names but doesn't spell out as a procedure. New concept: [[Honest Partial Answer Protocol]] (the stop/clarify/return-partial behavior itself, as distinct from the accounting argument that justifies it).

> [!note] Internal ordering note (non-blocking): the article's own body text states the *total-cost* ordering as "Transparency < Complexity < Fabrication (undetected worst)" — i.e., by preference, Transparency > Complexity > Fabrication — but then labels the closing rule "TFAB: transparency > fabrication > complexity," which places Fabrication ahead of Complexity. This matches the *naive token-cost* ordering (Transparency < Fabrication < Complexity) stated earlier, not the corrected total-cost ordering the rest of the piece argues for. Same naming pattern already exists in [[AIANT Framework]]'s header, so this is consistent with existing canon rather than a new contradiction — but it means the "TFAB" acronym literally encodes the naive (pre-correction) ordering, not the article's own conclusion. Flagging for Kev, not treating as a cross-page contradiction.

## Forward links — new pages created from this source

- [[Efficiency Collapse]] — the token-pressure syllogism + total-cost table
- [[Harm Condition Model]] — the three-condition harm test + population-scale convergence argument
- [[Honest Partial Answer Protocol]] — the stop/clarify/return-partial operational rule

## Links to existing canon

- [[AIANT Framework]] — this article is the publish-ready restatement of AIANT's core thesis ("Transparency > Fabrication > Complexity"); see ordering note above
- [[Fabrication Cost Ledger]] — same accounting argument (naive token cost vs. true total cost); this article adds the cost-shape table and the harm-condition population math as new material on top of that existing page
- [[Three-Tier Trust Framework]] — a different application of the same underlying distrust-of-fluent-output instinct, applied to client-facing data sovereignty rather than model output honesty
- [[Good AI]] — publisher; filed under the company's AI-Anthropology thought-leadership content line
- [[Kevin Tan]] — author

## Evidence status

Per `Good'Ai/VERIFICATION-LEDGER.md` item 5: audit **pending** (T-006). Provisional classification by this ingest (not a substitute for the T-006 audit):
- **M (methodology, reader-reproducible):** the efficiency-collapse syllogism, the cost-shape table, the harm-condition logical form, the TFAB stop/clarify/return-partial rule.
- **E (empirical, unreceipted as of this ingest):** the 1% fabrication rate / 5-interactions-per-day / 8B-population inputs to the harm calculation.
- No **I (intent)** claims present in this article (unlike Post 1, which needed an intent-softening edit).

`[NEEDS KEV: confirm whether the 1% harm-condition input is meant as illustrative-only (in which case it should be labeled as such in the published text) or as a sourced estimate (in which case it needs a receipt per the verification ledger).]`
