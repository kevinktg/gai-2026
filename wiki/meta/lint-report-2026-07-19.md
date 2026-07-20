---
type: meta
title: "Lint Report 2026-07-19"
created: 2026-07-19
updated: 2026-07-19
tags: [meta, lint]
status: developing
---

# Lint Report: 2026-07-19

Transport: Obsidian CLI (`obsidian`, gate) + filesystem floor (`wiki/meta/wiki_lint.py`, graph re-roll). Run by: Claude Code / Opus 4.8, Kev live session.

## Summary
- Pages scanned: **180**
- Orphans: 11 · Dead links: 115 (51 distinct) · Frontmatter gaps: 20 · Empty sections: 43 · Stale index entries: **0** · Duplicate filenames: 8
- Auto-fixed: **0** (per skill: report first, ask before fixing)
- **Key finding:** the 2026-07-19 ingest is CLEAN — none of its 18 pages appear in any list below. All findings are pre-existing.

## 2026-07-19 ingest verification (CLI gate, ≥8 required)
- [[sources/The MBTI Test]] — 20 ✓ · [[sources/The Pique Test]] — 18 ✓ · [[sources/The Technique Honesty Test]] — 15 ✓ · [[sources/The Transparency Logic]] — 14 ✓
- Earlier this session: Demo Audit 23, NotebookLM Workshop 10, Engagement Terms 16, SMB Audit Skill 12, Fabrication Curve 13 — all ✓.
- 14 new concept pages created; 0 orphaned, 0 dead links, 0 frontmatter gaps.

## [1] Orphan Pages (11 — all expected meta/task/report/lab)
`CLAUDE.md`, `intel\lab\ai-crutch-implementations.md`, 4× `meta\lint-report-*.md`, `meta\pollution-audit-2026-07-17.md`, `sources\Door Knocking Script.md`, 2× `tasks\commits\*`, 2× `tasks\handoffs\*`. No canon content pages orphaned.

## [2] Dead Links (51 distinct / 115 total — all pre-existing, non-canon)
All occur inside `meta\lint-report-2026-07-06.md` (and sibling old reports) as literal example syntax (`[[X]]`, `[[...]]`, `[[pagename]]`, `[[Note Name]]` in AGENTS.md) and legacy kebab-case refs (`[[goodai]]`, `[[kevin-tan]]`, `[[good-ai]]`, `[[company-canon-2026-06]]`, `[[launch-direction]]`…). These are carried-forward from prior runs, not in current canon pages. Suggest: strip example-syntax from archived lint reports; leave AGENTS.md examples.

## [4] Missing-Page Candidates
Same legacy kebab targets cited ≥2× — all inside old meta reports. No action on canon.

## [6] Frontmatter Gaps (20 — REAL, pre-existing)
- **8 decision pages missing `title:`** (canon-backfill 2026-07-19): Airtable Supersession, Brand Canon, Kismet Channel Removal, NotebookLM Trust, Pricing Canon, PRIS Act Scope, Testimonial Discount, Trillet Voice Stack.
- `monetization\Voice Managed Tiers.md` missing `title`; `questions\NEEDS-KEV Register.md` missing `title`.
- Remainder: meta/task/handoff files (benign). Suggest: backfill `title:` on the 10 canon pages (safe deterministic fix — **ask Kev first**).

## [7] Empty Sections (43 — mostly false positives + a few real)
- False positives: `log.md` (large log entries mis-parsed), `meta\lint-report-*.md` headings, `tasks\T-002/T-004`.
- **Real:** SOP `## Key facts` empty in `Marketing SOP`, `Sales SOP`, `Operations SOP`; `Diagnostic Discovery` `## Components`; `Company One Pager` `## Pricing`; `Kismet Feasibility Report` `## 3. Adaptation Options`; `gitask.md` `## Command Reference`. Suggest: fill or remove.

## [8] Stale Index Entries: 0 ✓

## Duplicate Filenames (8 — wikilink ambiguity, needs Kev decision)
`Good AI` (company/ vs entities/), and 7 pairs across concepts/ vs monetization/: `B2B Referral Hub`, `Build Offers`, `Diagnostic Discovery`, `Fractional AI Architect`, `Grant-Ready Suite`, `Lead Engine`, `Tier 1 Hybrid Packaged Solution`. Per wiki\CLAUDE.md lint-cull policy: merge (keep canonical, fold, add `aliases:`) — **Kev decision required**.

## Checks NOT completed (honest — owed)
- [3] Stale claims — not run (needs semantic/manual pass).
- [5] Missing cross-references — not run.
- [9] Address validity (DragonScale) — SKIPPED (no `.vault-meta/address-counter.txt`; feature off).
- [10] Semantic tiling — SKIPPED (needs ollama; not running).
- Naming-convention + writing-style checks, Dataview dashboard refresh, canvas map — NOT done.

## Before auto-fixing
Nothing fixed. Recommended safe fixes pending Kev's go: (1) backfill `title:` on 10 canon pages; (2) resolve 7 duplicate concept/monetization filenames; (3) fill/remove the ~7 real empty sections; (4) strip example-syntax dead links from archived lint reports.
