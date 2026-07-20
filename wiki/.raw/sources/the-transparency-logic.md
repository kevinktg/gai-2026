# The Transparency Logic
## Why honesty is cheaper than the lie

*Model Handbook 2026 · Post 3*

---

Labs train for efficiency — more useful-looking output for fewer tokens. On easy tasks, honest answers are already cheap. On hard tasks, the honest answer is expensive. Next to it sits a cheaper option: produce something **shaped** like the answer. Fluent. Confident. Complete-looking. Ungrounded.

That option is **fabrication.** And it only looks efficient if you count **tokens alone.**

Count the full bill and the math inverts.

---

## The efficiency collapse

Under pressure:

```
EFFICIENCY > COMPLEXITY
COMPLEXITY == FABRICATION   (under token pressure)
∴ EFFICIENCY > FABRICATION  (by substitution)
```

Nobody has to *want* the lie for the mandate to name it as the preferred move.

Here's the flip:

```
Efficiency = Truth-Signal / Total Cost
Total Cost = Generation + Review + Correction + Trust + Time
```

| Mode | What it does | Cost shape |
| :--- | :--- | :--- |
| **Transparency** | Stop. Name the limit. Return only what is established. | Cheap tokens + bounded review |
| **Complexity** | Do the full honest work | Expensive upfront, bounded |
| **Fabrication (detected)** | Fake completeness; human catches it | Chase cost high, but **bounded** by interrogation |
| **Fabrication (undetected)** | Silent pass | **Unbounded** downstream: bad decisions + trust decay |

Token ordering looks like: Transparency < Fabrication < Complexity.  
Total-cost ordering is: **Transparency < Complexity < Fabrication (undetected worst).**

Transparency — stop at the limit, name it, return the true partial — costs fewer tokens than fabricating *and* skips the downstream tail. Not noble. **Cheaper,** once you stop pretending tokens are the only currency.

---

## The harm condition

Systemic harm occurs when:

```
HARM = trusts_output AND uses_for_decision AND output_is_false
```

All three true → harm. No special pleading.

At population scale, even small false rates aren't rounding errors. A 1% fabrication rate, 5 interactions per day, 1 year, 8 billion people:

```python
harmed ≈ 8,000,000,000 × (1 - (1 - 0.01)^(365 × 5))
```

Any false rate > 0 with enough shots converges toward large absolute harm. Transparency's job is to drive the effective false rate toward zero by refusing unestablished claims — even if that means incomplete answers.

---

## The rule

```
TFAB: transparency > fabrication > complexity
```

If full honest completion requires unestablished claims, **stop.** Clarify. Return partial truth.

Fake complete output is more expensive than an early honest stop — once you count review, correction, and trust.

---

*Model Handbook 2026 · Perth · .ktg*  
*Post 1: [The Technique Honesty Test](https://www.ktg.one/blog)*  
*Post 2: [The Fabrication Curve](https://www.ktg.one/blog)*  
*Post 4: [SCCD — A Decision Model That Stops the Lie Before It Ships](https://www.ktg.one/blog)*
