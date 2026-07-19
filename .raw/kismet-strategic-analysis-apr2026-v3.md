---

title: "Kismet Strategic Analysis v3 — Corrected Cumulative Data"
date: 2026-04-07
type: strategic-analysis
client: kismet-finance
status: current
tags: [source, kismet, legacy]
---

Final corrected version of the Kismet strategic analysis. Fixes the cumulative-sum error from v2 — the DQ Status Tally is a CUMULATIVE daily snapshot (pipeline state per consultant per date), NOT a log of new events. All figures derived from snapshot comparisons, day-over-day changes, and within-snapshot ratios.

## Key Findings (corrected methodology)
- Pipeline grew from ~107 to ~157 active leads over 6 weeks (+47%), driven primarily by DJ's onboarding
- DJ: 0→58 leads in 5 weeks, matching Josh's pipeline; Apr 2 FA conversions show pipeline progression
- Shane is the actual closer but operates OFF-SYSTEM — barely uses Notion; his sales activity is unmeasured in CRM
- Josh (COO): trainer, coach, system operator; pipeline shrank 65→58, consistent with leads progressing to Shane for closing
- Lea (door-knocker): departing; 28 leads frozen 15+ days; no reallocation plan — $840 sunk pipeline cost at risk
- Rejection rate: ~16% (Feb) → ~45% peak (late Mar) → ~39% (early Apr); still 2.5x baseline
- All financial templates still $0 — operational data rich but financial data zero

## Critical Risks Identified
- Shane's CRM blind spot is THE linchpin — without his activity in Notion, sales are unmeasurable
- Single-closer concentration risk (Shane = 100% of actual closings)
- Rejection trend may be structural (territory exhaustion) — voice agent/bot are critical alternative channels
- Phase 3 at 0% — 50+ tasks including Ghost Detector that would catch Lea's frozen pipeline

## Decisions
- Option A+B hybrid: Close Revenue Gap + Diagnose the Funnel
- Highest-leverage action: Get Shane to adopt minimal daily Notion habit (even 5 min/day)
- Consider Fillout form → Notion push to reduce Shane's data entry friction
- DJ's Apr 2 FA conversions = strongest positive signal; coach to qualify leads for Shane handoff
- Future DQ analysis must use snapshot comparisons, NOT row sums

## Cross-References
- [[kismet-finance]] — client overview and delivery history
- [[kismet-strategic-analysis-apr2026-v1]] — v1 without DQ data
- [[kismet-strategic-analysis-apr2026-v2]] — v2 with cumulative sum errors
- [[gemini-export-dq-successful-outcomes]] — raw DQ analysis source
- [[gemini-export-dq-rejection-analysis]] — rejection trend source
