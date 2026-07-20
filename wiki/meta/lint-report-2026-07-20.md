---
type: meta
title: "Lint Report 2026-07-20"
created: 2026-07-20
updated: 2026-07-20
tags: [meta, lint]
status: developing
supersedes: "lint-report-2026-07-19.md (backlink figures invalid — wrong vault)"
---

# Lint Report: 2026-07-20

Transport: **filesystem only.** The Obsidian CLI was disqualified as a measurement instrument this session — see check 0. Run by Claude Code / Opus 4.8, Kev live session.

## Summary

- Source pages: **50** · vault markdown pages: **203**
- Source pages clearing ≥8 crosslinks (excluding `meta\` and `log.md`): **21 / 50**
- Sources with all five bookkeeping boxes: **4** (Demo Audit 20, Engagement Terms 14, NotebookLM Workshop 11, SMB Audit 10)
- Auto-fixed: reciprocal-link repairs on 6 pages · 1 stale claim corrected · 2 unlinked mentions linked
- Needs review: 1 duplicate pair, 5 off-domain pages, 8 duplicate filenames carried from 07-19

## [0] Instrument validity — NEW CHECK, and the reason this report exists

**The 2026-07-19 report's backlink figures are invalid.** `obsidian backlinks` operates on Obsidian's *active* vault, which is `02\08-Model-Handbook-2026` (1135 files; folders `04-MBTI-TEST`, `03-PIQUE-TEST`, `02-FAB-R-TEST`) — not 03. Evidence: `backlinks file="Trillet" total` → *File not found*; `file="Good AI"` → *File not found*; `vault="03"` silently ignored, returns the same 1135.

Claimed vs actual for the 07-19 batch:

| Source | Claimed | Actual |
|---|---|---|
| Demo Audit Allied Health | 23 | 15 |
| The MBTI Test | 20 | 8 |
| The Pique Test | 18 | 7 |
| Engagement Terms | 16 | 5 |
| The Technique Honesty Test | 15 | 8 |
| The Transparency Logic | 14 | 7 |
| The Fabrication Curve | 13 | 7 |
| SMB AI Opportunity Audit Skill | 12 | 4 |
| NotebookLM Workshop One-Pager | 10 | 4 |

**Rule added:** measure crosslinks on the filesystem until 03 is confirmed as Obsidian's active vault.

## [1] Orphan pages

`Door Knocking Script` — **0 inbound links**, and absent from index, log, and manifest. Its own text states the source PDF was never delivered to `.raw\`. Genuine orphan, but an honest one: it documents a missing asset rather than fabricating content. Remaining orphans are meta/task/report files as per 07-19.

## [2] Dead links

Zero dead links introduced by this session's writes (verified: every `[[link]]` in the 6 rewritten source pages resolves to an existing page). The 51 distinct dead links from 07-19 remain, all inside archived lint reports as literal example syntax.

## [3] Stale claims — COMPLETE, 1 found, 1 fixed

`concepts\Voice Operating Layer.md:40` asserted **99.99% (financially backed) / ~53 min** downtime. Canonical is **99.97%** (`entities\Trillet.md:72`, confirmed via SEA Business Plan 2026-05-25, required for all client-facing use).

Compounding defect: the page's own contradiction callout at L43 read *"website: 99.97%. This doc: 99.97%"* — printing the same figure twice while the table above still said 99.99%, rendering the flagged discrepancy invisible. Half-corrected in an earlier pass, never finished.

Both original figures were also internally inconsistent: 99.99% is ~4.3 min/month, and ~53 min/month is ~99.88%. **Corrected to 99.97% / ~13 min** (0.03% × 43,200 min).

## [4] Missing pages

No new missing-page candidates in canon. Legacy kebab-case targets remain confined to archived meta reports.

## [5] Missing cross-references — PARTIALLY COMPLETE

Repaired (each was a plain-text mention of a source with no link):
- `AI Readiness Audit.md:29` named the `smb_ai_opportunity_audit` skill without linking it
- `Lean Proposal Logic` — its Structure 1 *is* the skill's Phase 3B verbatim
- `Discovery Framework` — "recommend what's right, not what bills" is the same rule the skill enforces mechanically
- `Sales SOP` / `Operations SOP` — the June 2026 SOP set never linked to `Pre-Engagement Discovery SOP`, its own upstream gate; neither linked to `Engagement Terms` despite the proposal step attaching it and the 30-day check-in being an `Adoption Clause` completion criterion
- `Tier 1 Hybrid Packaged Solution` → `Business Plan 2026-27 v2`

**Well is dry.** A systematic scan for unlinked plain-text mentions across all non-meta pages returned only the two fixed above; every other hit was `log.md`, which legitimately names sources in prose.

## [6] Frontmatter gaps

Unchanged from 07-19: 10 real (8 decision pages + `Voice Managed Tiers` + `NEEDS-KEV Register` missing `title:`). Awaiting approval to backfill.

## [7] Empty sections

Unchanged: ~7 real (SOP `## Key facts` blocks, `Diagnostic Discovery ## Components`, `Company One Pager ## Pricing`, `Kismet Feasibility ## 3. Adaptation Options`, `gitask ## Command Reference`).

## [8] Stale index entries

`index.md` header claimed **100 pages** against **203** on disk — counts had been hand-incremented per batch and drifted. Now taken from the filesystem. Sources section ended at the 07-17 batch; 2026-07-20 batch added.

## [9] Address validity — SKIPPED

`scripts\allocate-address.sh` and `.vault-meta\address-counter.txt` absent ⇒ `DRAGONSCALE_ADDRESSES=0`. Correct to skip; missing `address:` fields are not defects here.

## [10] Semantic tiling — SKIPPED

`scripts\tiling-check.py` absent and ollama not running. Exit-code path not reachable.

## Duplicates

New this session: `Company Build Status.md` carries the `title:` and H1 of `Company Build Status by Domain.md` — two pages, one 2026-06-15 register. Flagged on the page, not merged (lint-cull policy requires Kev's canonical choice + `aliases:` fold). Adds to the 8 duplicate-filename pairs from 07-19.

## Why 29 source pages sit below 8 crosslinks

Classified, because "under-linked" is the wrong diagnosis:

| Cause | Count | Fixable by linking? |
|---|---|---|
| Dead-engagement Kismet archive | 8 | No — heavier linking would misrepresent a dead engagement as live |
| Binary `.docx` source, never read | 5 | No — needs the file |
| PDF never delivered | 1 | No — needs the file |
| Peripheral / no raw source | 15 | Mostly no — genuine single-reference pages |

> [!contradiction] STRUCK — this claim was FALSE
> An earlier pass in this same session asserted "42 of 50 source pages have no raw file on disk." **Wrong.** `03\.raw\` holds 279 files — the full corpus, including every source named as missing. The error came from scanning `wiki\.raw\` (deliberately emptied by Kev so the root would be the sole inbox) and never checking the root, despite `AGENTS.md` naming `.raw\gitask.py` at root. The "under-sourced" classification above is therefore WRONG for most rows: those pages are under-ingested, and the material to fix them is on disk. Canonical inbox = `03\.raw\`; canonical manifest = `03\.raw\.manifest.json`.

## Before auto-fixing

Pending Kev: (1) backfill `title:` on 10 canon pages; (2) resolve 9 duplicate pairs incl. the new one; (3) fill/remove ~7 real empty sections; (4) migrate or delete the 5 off-domain article pages; (5) supply missing originals for the raw-less sources.

