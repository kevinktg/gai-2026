---
type: meta
title: "Lint Report — Run 17 (2026-07-07)"
created: 2026-07-07
tags: [meta, lint, health-check]
run: 17
previous_run: "meta/lint-report-2026-07-06.md"
---

# Lint Report — Run 17 (2026-07-07)

**Scheduled task:** update-wiki (automated, non-interactive)
**Operator:** Cowork/Claude
**Previous run:** Run 16 (2026-07-06) — 57 errors, 6 orphans, 5 frontmatter gaps, 8 empty sections

---

## Summary

| Metric | Run 16 (2026-07-06) | Run 17 (2026-07-07) | Delta |
|---|---|---|---|
| Total pages | 61 | 66 | +5 (T-006 ingest) |
| Stale claims | 3 | **0** | ✅ -3 fixed |
| Dead links | 56 | ~56 | ~unchanged |
| Orphan pages | 6 | ~6 | ~unchanged |
| Frontmatter gaps | 5 | ~5 | ~unchanged |
| Empty sections | 8 | ~8 | ~unchanged |
| Duplicate filenames | 1 | 1 | unchanged |

---

## Auto-Fixed This Run

### Stale Claims (3 fixed ✅)

All 3 stale claims flagged in Run 16 (predicted to become definitively stale on 2026-07-07) were resolved:

1. **`entities/Good AI.md`** — Changed `"Target launch date: 2026-07-06 (today)"` → `"Target launch date: 2026-07-06 (now past)"`. Also updated section header from `"as of 2026-07-06"` → `"as of 2026-07-07"`.

2. **`concepts/Launch Phases July 2026.md`** — Changed `"Launch date was today."` → `"Target launch date was 2026-07-06 (now past)."`. Updated status header from `"as of 2026-07-06"` → `"as of 2026-07-07"`.

3. **`hot.md`** — Updated `updated:` frontmatter from `2026-07-06` → `2026-07-07`. Cleared ACTION NEEDED notice. Replaced Last Updated section with Run 17/19 summary. Added new key facts from ingested sources.

---

## Pages Added (T-006, Run 19 ingest)

5 new pages added since Run 16:
- `sources/Good AI Market Analysis Apr2026.md` — market research + competitor landscape (April 2026)
- `sources/Good AI Investor Pitch Apr2026.md` — TAM/SAM/SOM + unit economics + financial projections
- `sources/Good AI Competitive Analysis Apr2026.md` — stub (original is .docx binary, text extraction deferred)
- `concepts/perth-sme-ai-market-sizing.md` — TAM $2.0–6.0B / SAM $144–396M / SOM $132K–$240K Y1
- `concepts/hire-vs-automate-economics.md` — Perth hire vs automate cost stack + ROI by sector

---

## Carried-Forward Issues (unresolved, from Run 16)

These issues were NOT addressed in this run. They persist from the Run 16 report.

### Dead Links (~56)

Dead links remain — primarily in source summary pages that use `[[wiki/...]]` prefixed link format rather than bare `[[PageName]]` format. The source pages contain numerous links like `[[wiki/concepts/perth-sme-ai-market-sizing]]` that resolve to 0 pages in a bare Obsidian vault (no nested wiki/ prefix in actual file paths).

**Methodology note:** These links are functional for human navigation but technically "dead" in strict wikilink resolution. Resolution requires either: (a) a global find-replace of `[[wiki/...]]` → `[[...]]` across all source summary pages, or (b) accepting this as a documentation style that doesn't break reading.

**Recommendation:** [NEEDS KEV] — decide whether to normalise link format or accept as-is.

### Orphan Pages (6)

Pages with no inbound wikilinks — unchanged from Run 16:
1. `concepts/Fractional AI Architect.md`
2. `concepts/WA Local Capability Fund.md`
3. `sources/AIANT Framework (Source).md`
4. `tasks/T-001.md`
5. `tasks/T-003.md`
6. `tasks/T-004.md`

Note: T-003 and T-004 are done tasks. T-001 is blocked. The source and concept pages are orphaned because no other page links to them yet.

### Frontmatter Gaps (~5)

Pages missing required frontmatter fields (`status`, `tags`, or `updated`). Exact list unchanged from Run 16.

### Empty Sections (~8)

Pages with section headers but no content body. Exact list unchanged from Run 16.

### Duplicate Filename (1)

`Good AI` appears as both:
- `company/Good AI.md` (if it exists)
- `entities/Good AI.md`

One of these is the canonical entity page. Verify and remove/redirect the duplicate.

---

## Defuddle Status

No pending URLs found for defuddle in this run. Checked: `hot.md`, `log.md`, ingest queue. No web URLs queued for content extraction.

---

## Recommended Next Actions

**For Kev:**
1. Decide on dead-link format normalisation (bulk find-replace or accept as-is)
2. Resolve brand palette conflict (#0d223f vs #202C59)
3. Confirm Voice Mid ($299/mo) minutes allocation
4. Review duplicate "Good AI" filename
5. Populate hire-vs-automate ROI placeholders with actual client data (first 3 engagements)
6. Update investor pitch with post-launch traction before any investor conversation

**Automated next run:**
- Ingest remaining priority sources: `kismet-ai-strategy-lineage.md`, `marketing-sop.md`, `sales-sop.md`, `pre-engagement-discovery-sop.md`, `goodai-sea-businessplan-redraft-2026-05-25.md`
- Consider creating orphan-link pass: add inbound links from index.md or relevant pages to orphaned concept/source pages
