---

title: "Gemini Export — DQ Successful Outcomes Analysis (15:32)"
date: 2026-04-02
type: data-analysis
client: kismet-finance
status: complete
source_file: "Gemini Export 2 April 2026 at 15_32_35 UTC+8.docx"
tags: [source, dq, outcomes]
---

Gemini AI analysis of the DQ Status Tally "Successful" metric (Discovery + Sale) across consultants and over time. Contains Python code (pandas + altair) that processes the 170-row CSV dataset. NOTE: Uses raw cumulative sums which v3 of the strategic analysis identified as methodologically flawed — totals like "215 successful for Josh" are cumulative snapshots, not discrete events.

## Key Findings (pre-correction methodology)
- Josh: 215 successful outcomes (166 Discovery + 49 Sales) — top performer by volume; only consultant with significant Sales
- Shane: 19.5% success rate (54 from 277 total) — highest conversion efficiency
- Successful outcomes peaked late Feb/early March (18 in a single period), then declined through March
- Team total: 335 successful outcomes from 3,594 total leads (9.3% overall) — THESE ARE CUMULATIVE SUMS, not discrete counts
- Data structure: 170 rows with columns for Name, Date, CALLBACK, DISCOVERY, DNQ, SALE, FA, FAKE NUMBER, FUTURE PROSPECTS, NOT INTERESTED, NRA, Notes, OTM, REFER TO ACCOUNTANT, REFER TO BROKER, Total, WARM LEAD, Consultant, Formula, Doors knocked

## Cross-References
- [[kismet-strategic-analysis-apr2026-v3]] — corrected analysis using this data
- [[gemini-export-dq-rejection-analysis]] — companion rejection analysis
- [[kismet-finance]] — client context
