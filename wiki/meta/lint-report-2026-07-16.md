---
type: meta
title: "Lint Report 2026-07-16"
created: 2026-07-16
updated: 2026-07-16
tags: [meta, lint]
status: developing
---

# Lint Report: 2026-07-16

## Summary
- Pages scanned: 77
- Issues found: 51 real (after false-positive filtering)
- Auto-fixed: 0 (awaiting user go)
- Needs review: 51
- DragonScale address validation: **skipped** (not active — no `scripts/allocate-address.sh` + `address-counter.txt`)
- Semantic tiling: **skipped** (not active — no `scripts/tiling-check.py`)
- Transport: filesystem floor (no `.vault-meta/transport.json`)

**Progress vs history:** Orphans 6→**0** (resolved). Index dead-links →**0**. Dead links 56→**40** (path-style debt shrinking). The 1 duplicate filename persists across every run since Run 5 — still unresolved.

---

## 🔴 CRITICAL — Duplicate filename (wikilink ambiguity)

- **`Good AI`** exists in BOTH `wiki/company/Good AI.md` and `wiki/entities/Good AI.md`.
  Any bare `[[Good AI]]` resolves ambiguously — Obsidian picks one arbitrarily.
  **Fix:** rename one. Suggest `entities/Good AI.md` → `entities/Good AI (Entity).md` OR merge company/ into entities/ and redirect. Flagged every run since 2026-07-06; decide this one.

---

## Dead Links (40 total → 2 classes)

### Class A — target EXISTS, link format wrong (safe auto-fix: rewrite to Title Case)
| Bad link | Resolves to |
|---|---|
| `[[australia-ai-talent-gap-research]]` | Australia AI Talent Gap Research |
| `[[goodai-market-analysis-apr2026]]` ×2 | Good AI Market Analysis Apr2026 |
| `[[goodai-sea-businessplan-redraft-2026-05-25]]` ×3 | Good AI SEA Business Plan Redraft |
| `[[wiki/entities/kevin-tan]]` | Kevin Tan |
| `[[wiki/sources/Untitled/launch-direction]]` ×2 | Launch Direction |
| `[[wiki/sources/Untitled/launch-financial-statements]]` | Launch Financial Statements |
| `[[wiki/sources/Untitled/company-build-status-by-domain]]` | Company Build Status by Domain |

~10 links. All targets present; only the slug/path form is wrong. Bulk-fixable.

### Class B — target genuinely MISSING (needs stub OR link removal)
Path-style refs to folders that don't exist (`wiki/finance/`, `wiki/operations/`, `wiki/marketing/`, `wiki/sales/`, `wiki/clients/`, `wiki/frameworks/`):
- `wiki/finance/budget-2026-27`, `wiki/finance/_index`
- `wiki/operations/good-ai-deployment-process` ×2, `.../business-pulse`, `.../goal-tracking` ×2, `.../client-onboarding-sop`, `.../_index`
- `wiki/marketing/competitive-brief` ×3
- `wiki/sales/battlecard` ×2, `wiki/sales/_index`
- `wiki/clients/kismet-finance`, `[[Kismet Finance]]`
- `wiki/frameworks/business-process-discovery`
- `wiki/concepts/automations-over-ai` ×2, `wiki/concepts/ai-talent-deficit-australia` ×2
- `wiki/entities/trillet-ai` (note: `Trillet.md` exists — decide if this is the same entity or rename)
- `[[Questions]]`

~28 links across 5 source pages (Australia AI Talent Gap, Business Plan 2026-27 v2, Company Build Status by Domain, Kismet Feasibility, Launch Financial Statements). These are T-003/T-004-era ingestion artifacts referencing a planned folder taxonomy (finance/operations/marketing/sales) that was never built.

> `[[purpose]]` flagged but resolves in Obsidian (purpose.md at vault root, outside `wiki/` scan) — **benign, ignore**.

---

## Frontmatter Gaps (12 real; 2 report-files excluded)
Mostly missing `updated`; some missing `created`/`status`/`tags`:
- `sources/Launch Financial Statements.md` — created, updated, tags
- `sources/Australia AI Talent Gap Research.md` — status, created, updated
- `sources/Kismet Feasibility Report Apr2026.md` — status, created, updated
- `sources/Business Plan 2026-27 v2.md` — created, updated
- `sources/Company Build Status by Domain.md` — created, updated
- `sources/Pricing Canon Service List.md` — updated, tags
- `sources/Good AI Investor Pitch Apr2026.md` — status, updated
- `sources/Good AI Market Analysis Apr2026.md` — status, updated
- `sources/Good AI Competitive Analysis Apr2026.md` — updated
- `sources/Good AI Market Strategy Refinement.md` — updated
- `sources/SME Automation Strategy Research Plan.md` — updated
- `sources/Voice Agent Architecture Deep Dive.md` — updated

Safe auto-fix: backfill `updated:` = file mtime, `status: draft`, `tags: [source]` where absent.

---

## Empty Sections (8 real; 34 format-artifacts excluded)
**Genuinely empty content headings — need content or removal:**
- `concepts/Diagnostic Discovery.md` → `## Components`
- `gitask.md` → `## 📖 Command Reference` (ironically empty)
- `sources/Company One Pager.md` → `## Pricing (from [[Company Canon 2026-06]])`
- `sources/Good AI SEA Business Plan Redraft.md` → `## Canonical facts established`
- `sources/Kismet Feasibility Report Apr2026.md` → `## 3. Adaptation Options`
- `sources/Marketing SOP.md` → `## Key facts`
- `sources/Operations SOP.md` → `## Key facts`
- `sources/Sales SOP.md` → `## Key facts`

**Excluded as false positives (34):** `log.md` append-format entries (16 — entry text lives in the `## [date]` heading by design), task title→subhead structures in `tasks/` + `handoffs/` (8), old `meta/` lint-report + dashboard section headers (10).

---

## Not run / clean
- **Orphans:** 0 ✅
- **Index stale entries:** 0 ✅
- **Address validation:** skipped (DragonScale off)
- **Semantic tiling:** skipped (ollama/script off)

---

## Recommended fix order
1. **Duplicate `Good AI`** — decide rename/merge (CRITICAL, your call — recurring).
2. **Class A dead links** (~10) — bulk rewrite to Title Case. Safe auto-fix.
3. **Frontmatter backfill** (12) — mtime + defaults. Safe auto-fix.
4. **Class B dead links** (~28) — needs decision per link: stub the missing page, or strip the dead ref. Bulk decision: are finance/operations/marketing/sales meant to become real folders, or were those refs speculative?
5. **Empty sections** (8) — fill or delete heading.
