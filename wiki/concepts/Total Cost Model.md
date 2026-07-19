---
type: concept
title: "Total Cost Model"
created: 2026-07-19
updated: 2026-07-19
tags: [concept, ai-anthropology, fabrication, good-ai, ip]
status: active
sources: ["[[sources/The Transparency Logic]]"]
---

# Total Cost Model

From [[sources/The Transparency Logic]]: fabrication only looks efficient if you count tokens alone.

```
Efficiency = Truth-Signal / Total Cost
Total Cost = Generation + Review + Correction + Trust + Time
```

| Mode | Cost shape |
|---|---|
| Transparency | cheap tokens + bounded review |
| Complexity | expensive upfront, bounded |
| Fabrication (detected) | chase cost high, but **bounded** by interrogation |
| Fabrication (undetected) | **unbounded** downstream: bad decisions + trust decay |

Token ordering: Transparency < Fabrication < Complexity. **Total-cost ordering: Transparency < Complexity < Fabrication (undetected worst).** This is what makes [[Efficiency Collapse]] reverse into [[Honest Partial Answer Protocol]]. Part of the [[AIANT Framework]].

## Related
[[sources/The Transparency Logic]] · [[Efficiency Collapse]] · [[Honest Partial Answer Protocol]] · [[Fabrication Cost Ledger]]
