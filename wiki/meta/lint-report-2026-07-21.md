---
type: meta
title: "Lint Report 2026-07-21"
created: 2026-07-21
updated: 2026-07-21
tags: [meta, lint]
status: developing
---

# Lint Report: 2026-07-21

All counts filesystem-derived (Read/Glob/Grep). `obsidian backlinks` NOT used — it drives the wrong vault (`02\08-Model-Handbook-2026`). Prior reports' backlink figures are void. Inbound-link counts exclude `index.md`, `log.md`, `hot.md`, `overview.md`, and all of `meta/`. Dead-link scan ignores example wikilinks quoted inside `lint-report-*.md`, `log.md`, `AGENTS.md`.

## Summary
- Pages scanned: **212** (`wiki/**/*.md`)
- Checks run: 1-8 + naming + writing-style + dashboard. Checks 9 & 10 skipped by detection (no address counter, no tiling script).
- Dead links: **0** · Missing pages: **0** · Stale claims: **0 open** · Empty sections: **0** (first scan's 21 were false positives) · Orphans: **0 actionable** (3 fixed this run).
- Fixed this run: 3 orphan links, `purpose.md` frontmatter, `hot.md` stale line, dashboard refresh.
- **1 open action, needs Kev:** 8 duplicate filenames (canonical-folder decision). Plus report-only: 7 kebab-case filenames, 2 infra docs sans frontmatter.

## Findings by severity (skill How-to-think §4/§9 — tier by impact, not ease)

### BLOCKER
- None. No defect breaks vault integrity or ships a false fact to a client artifact right now.

### HIGH
- **8 duplicate filenames** — wikilink uniqueness broken; a bare `[[Build Offers]]` / `[[Good AI]]` resolves nondeterministically. Every pathless link to these 8 stems is a latent wrong-target. Needs Kev canonical-folder call (`STATE.md:30`). **The only open action from this lint.**

### MEDIUM
- **7 naming violations** — kebab-case filenames; report-only (path-linked in index; rename needs `aliases:` first).

### LOW
- **2 infra docs no frontmatter** — `wiki/AGENTS.md`, `wiki/CLAUDE.md` (arguably exempt like index/log; `purpose.md` fixed this run).
- gitask machinery (commits/handoffs) frontmatter — by-design (skill §8 ACCEPT: flag, don't force).

### RESOLVED THIS RUN
- **4 content orphans → 0 actionable.** Fixed `AIANT Framework (Source)` (self-link bug on `concepts/AIANT Framework.md:57`), `Door Knocking Script` (wired into `Door Knocking and Area Movement System` Sources), `PRIS Act Scope Decision` (wired into `PRIS Act Scope Correction` Connections). `intel/lab/ai-crutch` orphan is acceptable (quarantine). 11 remaining orphans are all infra/gitask machinery.
- **Empty sections: 0.** The first scan reported 21; **all false positives** — templates (excluded) + container H2s whose child is an H3 (e.g. `Company One Pager ## Pricing` has full tables under `### Productised builds`/`### Voice`). Corrected detector (heading empty only if no body AND no deeper child before next same/higher heading) returns 0. No canon section is actually empty.
- **`hot.md:58` stale bookkeeping line** cleared.

## Root causes & process improvement (skill §5 CONNECT-lat / §10 GROW)
1. **Monetization backfill (2026-07-19) duplicated instead of linked** → root of 7 of 8 dupe filenames. It copied concept pages into `monetization/` rather than linking the existing concept. Process fix: backfill should link canon, not fork it.
2. **`(Source)` suffix pages get self-linked** → `AIANT Framework.md` pointed its own Sources bullet at `[[AIANT Framework]]` (itself) instead of `[[AIANT Framework (Source)]]`, orphaning the real source. Process fix: ingest must verify a source-page link resolves to the source file, not the concept.
3. **Reciprocal-link debt** (known, 07-20) is the same class as orphans — outbound links written, inbound never drawn. This is the recurring disease the failure logs name; orphan count is its lint signature.
4. **The lint tool itself lied first (empty-section detector).** A naive "heading followed by heading = empty" rule false-positived 21 sections, including a HIGH severity claim I put in this report. Caught only by reading the actual file (`Company One Pager ## Pricing` had full tables). Lesson (mirrors the vault failure logs): verify the instrument before trusting its output — a lint finding is a claim, not a fact, until the page is read. Detector fixed to require no-body-AND-no-child.

## Orphan Pages (14 → 11 after fixes; 0 actionable content orphans)
3 real content orphans FIXED this run (verified by re-count, inbound now ≥1):
- [[AIANT Framework (Source)]] — was orphaned by a self-link bug: `concepts/AIANT Framework.md:57` linked `[[AIANT Framework]]` (itself). Corrected to `[[AIANT Framework (Source)]]`.
- [[Door Knocking Script]] — wired into `concepts/Door Knocking and Area Movement System.md` under a new `## Sources`.
- [[PRIS Act Scope Decision]] — wired into `concepts/PRIS Act Scope Correction.md` Connections.

Remaining 11 orphans all by-design (not defects): `wiki/CLAUDE.md`, `wiki/purpose.md`, `wiki/gitask.md`, `intel/lab/ai-crutch-implementations` (quarantine), `tasks/T-003/T-004/T-005`, `tasks/commits/*` (2), `tasks/handoffs/*` (2).

## Dead Links (0 real)
No dead links in content pages. The two hits — `[[links]]` (`hot.md`), `[[wikilinks]]` (`_templates/`) — are template/prose placeholders, not real targets. The 51 "dead links" a naive scan reports are all example links quoted inside old lint reports and `log.md`.

## Missing Pages (0 real)
No concept mentioned in 3+ content pages lacking a page. (Only hit was the `wikilinks` placeholder.)

## Cross-Reference Gaps (check 5 — RAN, report-only)
Scanned every content page for entity-name mentions carrying zero wikilink to that entity anywhere on the page. Raw metric over-reports: the link-once convention (link first mention, prose thereafter) is correct style, so a high count is not a defect. True zero-link mentions in ≥2 content pages:

| Entity | Pages with a mention but no link | Note |
|---|---|---|
| Good AI | 48 | mostly prose self-reference in Good-AI docs — linking every one = over-link. Skip. |
| goodai.au | 12 | candidate: link first mention on offer/launch pages |
| Trillet | 11 | candidate: voice/pricing pages that discuss it unlinked |
| Twilio | 11 | mostly Kismet-context pages |
| Notion / Deepgram / Shopify / Airtable / Upwork / Retell AI / NotebookLM / Make.com | 4–9 each | tool mentions in plans/decisions |

Verdict: **report-only, no auto-fix.** Auto-linking every mention risks over-linking (the inverse defect). Genuine fix is per-page first-mention linking during ingest, not a lint sweep. The 07-20 reciprocal-backlink debt (`AI Readiness Audit`, `Lean Proposal Logic`, `Discovery Framework`) — a different, real defect — is already repaired (`STATE.md:73`). Tags naming: all lowercase (clean).

## Frontmatter Gaps (8 — 0 canon content)
- `wiki/AGENTS.md`, `wiki/CLAUDE.md`, `wiki/purpose.md` — NO frontmatter (infra docs; add or accept as exempt).
- `tasks/commits/commit_20260705_190410`, `commit_20260705_195224` — missing created,updated,tags (gitask machinery).
- `tasks/handoffs/handoff_20260705_190506`, `handoff_20260705_195234`, `handoff_latest` — missing status,created,updated (gitask machinery).

## Stale Claims (RESOLVED)
- Voice Operating Layer SLA: **fixed**. `concepts/Voice Operating Layer.md:40` reads 99.97% (canonical), with correction callouts at :43/:45/:47. `entities/Trillet.md:72` holds 99.97% canonical. Every remaining `99.99` in content sits inside a correction/contradiction callout. Only cleanup: `hot.md:58` still lists it as an owed check — remove that line.

## Empty Sections (0 — first scan's 21 were all false positives)
Corrected. The naive detector flagged any heading whose next non-blank line was another heading — which wrongly caught H2 containers (`## Pricing` → `### Productised builds` … with full tables) and templates. Re-run with proper nesting logic (a heading is empty only if there is no body text AND no deeper child heading before the next same-or-higher heading): **0 true empty sections.** `Company One Pager ## Pricing`, the SOP `## Key facts`, `Diagnostic Discovery ## Components` all have content under child headings or bullets. Lesson recorded in Root Causes.

## Filename Uniqueness (8 violations)
Same stem in two folders — a pathless `[[link]]` cannot resolve deterministically:
- `B2B Referral Hub` — concepts/ + monetization/
- `Build Offers` — concepts/ + monetization/
- `Diagnostic Discovery` — concepts/ + monetization/
- `Fractional AI Architect` — concepts/ + monetization/
- `Grant-Ready Suite` — concepts/ + monetization/
- `Lead Engine` — concepts/ + monetization/
- `Tier 1 Hybrid Packaged Solution` — concepts/ + monetization/
- `Good AI` — company/ + entities/

Pattern: the monetization backfill (07-19) duplicated 7 concept pages into `monetization/` instead of linking them. `Good AI` is a company-vs-entity split. All need Kev's merge/canonical-home decision (lint-cull policy, `wiki/CLAUDE.md`).

## Stale Index Entries
`index.md` links spot-checked against disk — no dead index entries found in this pass (the page was refreshed 07-20). Not exhaustively re-walked.

## Naming Conventions (7 violations, report-only)
Filenames not Title-Case-with-spaces (rule: `Machine Learning.md`):
- `concepts/hire-vs-automate-economics.md`
- `concepts/perth-sme-ai-market-sizing.md`
- `intel/lab/adhd-ai-market-opportunity.md`
- `intel/lab/ai-crutch-implementations.md`
- `sources/goodai-brand-system.md`
- `sources/goodai-design-system.md`
- `sources/prd-goodai-voice-site-polish.md`

Do NOT bulk-rename: several are referenced via path-style links (`[[concepts/perth-sme-ai-market-sizing]]`) in `index.md`; renaming breaks those links unless `aliases:` added. Folders all conform (lowercase-dash).

## Writing Style (0 real violations)
Hedge/filler scan (`basically|simply|really|it seems|perhaps|might be|sort of|kind of`) over content pages returned 3 hits, all false positives: one quoted user note in `intel/lab/`, two "precisely/exactly the kind of" (assertive, not hedging). No declarative-tense or missing-citation issues surfaced this pass.

## Dataview Dashboard
`wiki/meta/dashboard.md` exists; hand-written Lint Status block refreshed to this run (2026-07-21, 212 pages). Query blocks auto-recompute in Obsidian.

## Canvas Map
`wiki/meta/overview.canvas` exists (+ 5 dashboards under `wiki/canvases/`). Not regenerated this pass — present and non-stale.

## Checks skipped (by detection, not omission)
- **9 Address validity** — `DRAGONSCALE_ADDRESSES=0` (no `.vault-meta/address-counter.txt`).
- **10 Semantic tiling** — no `scripts/tiling-check.py` in vault; ollama on PATH but helper absent.
