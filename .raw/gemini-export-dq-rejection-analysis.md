---

title: "Gemini Export — DQ Rejection Rate Analysis (15:36)"
date: 2026-04-02
type: data-analysis
client: kismet-finance
status: complete
source_file: "Gemini Export 2 April 2026 at 15_36_53 UTC+8.docx"
tags: [source, dq, analysis]
---

Gemini AI analysis of negative outcomes (FAKE NUMBER + NOT INTERESTED + FUTURE PROSPECTS) across consultants and over time. Contains Python code processing the DQ Status Tally CSV with pandas and altair visualizations. Rejection rate = negative outcomes / total leads.

## Key Findings
- Overall rejection rate surged from ~15.2% (late Feb) → 30%+ (early Mar) → 44.6% peak (late Mar) → 39.4% (early Apr)
- Shane: highest overall rejection rate at 42.2% (117/277) but extreme daily volatility — hit 100% on several low-volume days
- Lea: 39.8% rejection rate (430/1,080)
- Josh: 36.4% rejection rate (794/2,180) — manages largest volume
- DJ: lowest rejection rate at 31.6% (18/57) — but smallest sample
- Josh and Lea followed consistent upward trend, converging around 40-45% by end of period
- The code documents the full data pipeline: load CSV, set headers, filter TOTAL/NaN rows, convert numeric, calculate per-consultant and daily aggregate rejection rates
- NOTE: Rejection rates are within-snapshot ratios and remain valid even after the cumulative-sum methodology correction in v3

## Cross-References
- [[kismet-strategic-analysis-apr2026-v3]] — uses these rejection trends in strategic recommendations
- [[gemini-export-dq-successful-outcomes]] — companion success analysis
- [[kismet-finance]] — client context
