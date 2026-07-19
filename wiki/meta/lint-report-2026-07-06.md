---
type: meta
title: "Lint Report 2026-07-06"
created: 2026-07-06
updated: 2026-07-06
tags: [meta, lint]
status: active
run: 16
---

# Lint Report: 2026-07-06 (Run 16 — Scheduled)

> **Continuation of Run 15. 0 changes since Run 15.** Automated scheduled scan (update-wiki task). Filesystem scan via bash (Obsidian MCP not running). Pages scanned: **52 total / 41 content pages** (excluding meta, commits, handoffs subdirs). Dead link count revised to **56** (methodology difference from prior runs — inline bracket-escaped links in source pages now counted individually). Stale claim E3 (launch target "today") remains active — 2026-07-06 is today, language will become definitively stale tomorrow (2026-07-07). No new pages. No issues resolved.

## Run 16 Summary

| Metric | Count | Δ Run 15 |
|--------|-------|----------|
| Pages scanned (total) | 52 | — (unchanged) |
| Content pages scanned | 41 (excl. meta/commits/handoffs) | — |
| Errors (critical) | 57 (1 dup filename + 56 dead links + 3 stale claims) | +4 dead links (methodology) |
| Warnings | 6 orphan pages | −2 vs Run 15 (tasks/commits excluded from scope) |
| Informational | 8 empty sections, 5 frontmatter gaps, cross-ref gaps | −2 FM gaps (excl. commits/handoffs) |
| Resolved since Run 15 | 0 | — |
| Auto-fixed this run | 0 (automated — report-only) | — |
| Needs Kev review | 5 | — (unchanged) |
| MCP access | bash/filesystem (Obsidian not running) | — |
| DragonScale address validation | Not active (skipped — no .vault-meta or scripts/) | — |
| Semantic tiling | Not active (skipped — no scripts/tiling-check.py) | — |

## Pages Confirmed This Run

| Page | Issue | Status |
|---|---|---|
| `concepts/Launch Phases July 2026.md` | E3: "Launch date was today" (2026-07-06) | ⚠️ Will be stale 2026-07-07 |
| `wiki/hot.md` | E3: "Launch target was today (2026-07-06)" | ⚠️ Will be stale 2026-07-07 |
| `entities/Good AI.md` | E3: "Target launch date: 2026-07-06 (today)" | ⚠️ Will be stale 2026-07-07 |
| `concepts/AIANT Framework.md` | Dead link: `[[AIANT Framework]] (source)` vs `[[AIANT Framework (Source)]]` | ❌ Unchanged |
| `company/Good AI.md` + `entities/Good AI.md` | Duplicate filename stem 'Good AI' | ❌ Unchanged |

## Orphan Pages (6)

Pages with no inbound wikilinks from other content pages:

- `concepts/Fractional AI Architect.md` — concept page, not linked from any other page
- `concepts/WA Local Capability Fund.md` — concept page, not linked from any other page
- `sources/AIANT Framework (Source).md` — source page, no inbound links (note: `[[AIANT Framework]] (source)` dead link in AIANT Framework concept page is the expected link but mis-formatted)
- `tasks/T-001.md` — superseded task (intentionally isolated, status: blocked/superseded)
- `tasks/T-003.md` — done task (intentionally isolated)
- `tasks/T-004.md` — done task (intentionally isolated)

> **Note:** T-001, T-003, T-004 are completed/superseded tasks. Orphan status is expected — no action needed. `Fractional AI Architect` and `WA Local Capability Fund` should be linked from `concepts/` index or related pages.

## Dead Links (56)

All 56 dead links are concentrated in **5 source pages** that use legacy or malformed wikilink syntax (bracket-escaped paths, `wiki/` prefixed paths, lowercase slugs). These source pages were ingested from raw documents and contain auto-generated cross-reference attempts.

**Affected source pages:**
- `sources/Australia AI Talent Gap Research.md` — 11 dead links (uses `wiki/concepts/ai-talent-deficit-australia` slug style, `sources/good-ai` etc.)
- `sources/Business Plan 2026-27 v2.md` — 12 dead links (uses `wiki/finance/budget-2026-27`, `wiki/operations/` paths)
- `sources/Company Build Status by Domain.md` — 10 dead links (uses `wiki/operations/`, `wiki/marketing/`, `wiki/sales/` paths)
- `sources/Kismet Feasibility Report Apr2026.md` — 11 dead links (uses `wiki/clients/`, `wiki/frameworks/`, `wiki/concepts/` slug paths)
- `sources/Launch Financial Statements.md` — 12 dead links (uses `wiki/finance/`, bracket-escaped refs)

**Root cause:** These sources contain wikilinks using path-style notation (`wiki/subfolder/slug`) and lowercase-slug naming that doesn't match the vault's Title Case filename conventions. The actual pages exist under different names (e.g., `[[AIANT Framework]]` not `[[wiki/concepts/ai-talent-deficit-australia]]`).

**Suggested fix (Kev review required):** Strip or rewrite the dead-link sections in these 5 source pages to use correct Title Case wikilink targets, or leave as-is since source pages are archival.

## Frontmatter Gaps (5)

Source pages using `last_updated` instead of the required `created` + `updated` fields:

- `sources/Australia AI Talent Gap Research.md` — missing: `status`, `created`, `updated` (has `last_updated`)
- `sources/Business Plan 2026-27 v2.md` — missing: `created`, `updated` (has `last_updated`)
- `sources/Company Build Status by Domain.md` — missing: `created`, `updated` (has `last_updated`)
- `sources/Kismet Feasibility Report Apr2026.md` — missing: `status`, `created`, `updated` (has `last_updated`)
- `sources/Launch Financial Statements.md` — missing: `created`, `updated` (has `last_updated`)

**Suggested fix (safe to auto-fix):** Rename `last_updated` → `updated` and add `created: 2026-07-06` as backfill date in these 5 pages.

## Empty Sections (8)

- `gitask.md`: `## 📖 Command Reference` — heading with no content
- `sources/Company One Pager.md`: `## Pricing (from [[Company Canon 2026-06]])` — heading with no content
- `sources/Kismet Feasibility Report Apr2026.md`: `## 3. Adaptation Options` — heading with no content
- `tasks/T-002.md`: `# T-002: goodai.au Voice Site Polish` — body is empty
- `tasks/T-002.md`: `## Execution Plan` — no content
- `tasks/T-003.md`: `# T-003: Wiki Ingest - Workspace Root Backlog` — title heading only
- `tasks/T-004.md`: `# T-004: Wiki Ingest - Drive Batch 2026-06-08 Queue` — title heading only
- `tasks/T-004.md`: `## Status: done (partial) — 2026-07-06` — heading only

## Stale Claims (3)

- `concepts/Launch Phases July 2026.md` (line 31): *"Launch date was today."* — written 2026-07-06, accurate today; becomes stale 2026-07-07.
- `wiki/hot.md`: *"Launch target was today (2026-07-06)."* — same.
- `entities/Good AI.md`: *"Target launch date: 2026-07-06 (today)"* — same.

**Action needed by 2026-07-07:** Update these 3 pages to reflect whether launch happened, what shipped, and what's next. Replace "today" language with factual past-tense or current-state language.

## Duplicate Page Names (1)

- `'Good AI'`: exists at both `company/Good AI.md` AND `entities/Good AI.md`.

These serve different purposes (company doc vs entity card) but share a wikilink stem — `[[Good AI]]` is ambiguous in Obsidian. Suggest: rename one to `Good AI (Entity)` or merge the two.

## Address Validation

Skipped — DragonScale not active (no `.vault-meta/address-counter.txt`, no `scripts/allocate-address.sh`).

## Semantic Tiling

Skipped — `scripts/tiling-check.py` not found.

---

# Lint Report: 2026-07-06 (Run 15 — Scheduled)

> **Continuation of Run 14. 0 changes since Run 14.** Automated scheduled scan (update-wiki task). Obsidian MCP unavailable (not running); Desktop Commander used as filesystem fallback. Pages scanned: **52 physical / 51 unique stems** (unchanged). All 53 errors carry forward. No issues resolved.

## Run 15 Summary

| Metric | Count | Δ Run 14 |
|--------|-------|----------|
| Pages scanned | 52 physical / 51 unique stems | — (unchanged) |
| Errors (critical) | 53 (1 dup filename + 51 dead links + 3 stale claims) | — (unchanged) |
| Warnings | 8 orphan pages | — (unchanged) |
| Informational | 11 empty sections, 10 frontmatter gaps, 10+ cross-reference gaps | — (unchanged) |
| Resolved since Run 14 | 0 | — |
| Auto-fixed this run | 0 (automated — report-only) | — |
| Needs Kev review | 5 | — (unchanged) |
| MCP access | Desktop Commander only (Obsidian not running) | — |
| DragonScale address validation | Not active (skipped) | — |
| Semantic tiling | Not active (skipped) | — |

## Pages Confirmed (sampled this run)

| Page | Issue | Confirmed Status |
|---|---|---|
| `entities/Good AI.md` | E3: "Target launch date: 2026-07-06 (today)" | ❌ Unchanged |
| `hot.md` | E3: "Launch target was today (2026-07-06)" | ❌ Unchanged |
| `concepts/Launch Phases July 2026.md` | E3: "Launch date was today." in `## Status (as of 2026-07-06)` | ❌ Unchanged |
| `concepts/AIANT Framework.md` | `[[AIANT Framework]] (source)` should be `[[AIANT Framework (Source)]]` | ❌ Unchanged |

No new pages added. No pages deleted. No errors resolved. All action items from Run 14 carry forward unchanged.

---

# Lint Report: 2026-07-06 (Run 14 — Scheduled)

> **Supersedes Run 13 (same date).** Automated scheduled scan. Pages scanned: **52 physical / 51 unique stems** (one stem collision from unresolved `Good AI` duplicate). **0 new pages, 0 resolved issues since Run 13.** The launch date stale claims remain active — 2026-07-06 was yesterday's target date; "(today)" language is now definitively stale.

## Summary

| Metric | Count | Δ Run 13 |
|--------|-------|------------|
| Pages scanned | 52 physical / 51 unique stems | — (unchanged) |
| Errors (critical) | 53 (1 dup filename + 51 dead links + 3 stale claims) | — (unchanged) |
| Warnings | 8 orphan pages (5 expected/benign, 3 actionable) | ↓1 (handoff_latest no longer orphan, confirmed) |
| Informational | 11 empty sections, 10 frontmatter gaps, 10+ cross-reference gaps | — (unchanged) |
| Resolved since Run 13 | 0 | — |
| Auto-fixed this run | 0 (automated run — report-only) | — |
| Needs Kev review | 5 | — (unchanged) |
| DragonScale address validation | Not active (skipped) | — |
| Semantic tiling | Not active (skipped) | — |

**Dead link count methodology:** 41 unique dead-link targets found in content pages (excluding meta/ self-references). Run 13 reported 51 by counting per-page occurrences of each target; both counts reflect the same underlying root cause (path-style ingestion artifacts in 5 source pages + genuinely missing concept/entity stubs).

---

## ✅ Resolved Since Run 13

None. Zero issues resolved between Run 13 and Run 14.

---

## 🔴 Errors (Run 14)

### E1 — Duplicate Filename: `Good AI` *(CRITICAL — carried from Run 10, 13 runs unresolved)*

`company/Good AI.md` and `entities/Good AI.md` share the same stem. Any `[[Good AI]]` wikilink resolves ambiguously in Obsidian.

**Action required [NEEDS KEV]:** Both pages have substantive, non-overlapping content. Decide which is canonical, merge the other, delete the duplicate.

---

### E2 — Dead Links (51 occurrences / 41 unique targets, carry-over)

Unchanged from Run 13. Root cause: 5 source pages written by an early ingest agent using path-style `[[wiki/folder/page]]` syntax referencing folders that were never created (finance/, marketing/, operations/, sales/).

New observation this run: `sources/Business Plan 2026-27 v2.md` references `[[launch-financial-statements]]` (slug format) — the page exists as `[[Launch Financial Statements]]`. This is a casing/slug mismatch, not a truly missing page.

**Quick fix still open:** `[[goodai]]` referenced in 9 content pages (concepts/Brand System, company/Good AI, entities/Good AI, multiple sources). The entity `entities/goodai.au.md` has stem `goodai.au`, not `goodai`. All `[[goodai]]` links are dead. Should be `[[goodai.au]]`.

---

### E3 — Stale Claims (3 active)

| Page | Claim | Status |
|---|---|---|
| `entities/Good AI.md` | "Target launch date: 2026-07-06 (today)" | **STALE** — date has passed |
| `concepts/Launch Phases July 2026.md` | "Launch date was today." | **STALE** — date has passed |
| `hot.md` | "Launch target was today (2026-07-06)." | **STALE** — date has passed |

All three say "today" in reference to 2026-07-06, which is now past. The launch did not complete (P1/P2 gates still open per the pages themselves). These need updating to reflect post-launch-target status.

**Action required [NEEDS KEV]:** Update launch status language in the three pages above. Suggested: change "(today)" → "(target was 2026-07-06)" and update the status section to reflect actual current phase.

---

## ⚠️ Warnings (Run 14)

### W1 — Orphan Pages

8 pages with no inbound wikilinks. 5 are benign operational files (commits, handoffs); 3 are actionable.

| Page | Type | Disposition |
|---|---|---|
| `entities/goodai.au.md` | Entity | **Actionable** — 12+ pages link to `[[goodai]]` (dead) or `[[goodai.au]]`; add `[[goodai.au]]` links to key pages |
| `concepts/Fractional AI Architect.md` | Concept | **Actionable** — mentioned in company/Good AI.md without wikilink |
| `concepts/WA Local Capability Fund.md` | Concept | **Actionable** — referenced in grant context without links |
| `tasks/T-003.md` | Task | Benign (completed task) |
| `tasks/T-004.md` | Task | Benign (completed task) |
| `tasks/commits/commit_20260705_190410.md` | Commit | Benign |
| `tasks/commits/commit_20260705_195224.md` | Commit | Benign |
| `tasks/handoffs/handoff_20260705_190506.md` | Handoff | Benign |

---

## ℹ️ Informational (Run 14)

### Frontmatter Gaps (10 pages)

5 source pages missing `status`, `updated`, `created`: `Australia AI Talent Gap Research`, `Business Plan 2026-27 v2`, `Company Build Status by Domain`, `Kismet Feasibility Report Apr2026`, `Launch Financial Statements`.

5 operational files (commits/handoffs) missing date/tag fields — treated as schema variants, low priority.

### Empty Sections (11)

Unchanged from Run 13: `gitask.md` (Command Reference), `sources/Company One Pager.md` (Pricing), `tasks/T-002.md`, `T-003.md`, `T-004.md` stubs, and 3 handoff packets.

### Cross-Reference Gaps (10+)

Notable unlinked mentions in content pages:
- `concepts/Build Offers.md`: "Shopify" mentioned 3× without `[[Shopify]]`
- `concepts/Launch Phases July 2026.md`: "Shopify" 5×, "Upwork" 1×, "goodai.au" 1× — all unlinked
- `concepts/Kismet.md`: "Good AI" 4×, "Kismet" 16× — self-references expected but cross-page refs missing
- `concepts/WA Local Capability Fund.md`: "Good AI" 4× unlinked

---

## 📋 Kev Review Queue (unchanged from Run 13)

| # | Item | Priority | Age |
|---|---|---|---|
| 1 | Merge/delete `Good AI` duplicate filename | HIGH | 4+ days |
| 2 | Update "today" stale claims in 3 pages | HIGH | since 2026-07-06 |
| 3 | Fix `[[goodai]]` dead links → `[[goodai.au]]` in 9 pages | MED | carry-over |
| 4 | Wire `entities/goodai.au.md` inbound links | MED | carry-over |
| 5 | Link orphan concepts (Fractional AI Architect, WA Local Capability Fund) | LOW | carry-over |

---

## Run 13 Report (archived below)

> Run 13 content preserved for reference. All errors in Run 13 carry forward unchanged into Run 14.

---

## ✅ Resolved Since Run 12

- **E3 — Stale Claim in `entities/Good AI.md` Technology Stack**: Fixed 2026-07-06 by Kimi. Removed "[NEEDS KEV]" and Retell/Deepgram/Twilio alternatives; replaced with confirmed Trillet decision per `Voice Offer.md` and `Kevin Tan.md`. *(was AGENT — HIGH)*

---

## 🔴 Errors

### E1 — Duplicate Filename: `Good AI` *(CRITICAL — carried from Run 10)*

Two pages share the same stem. Obsidian `[[Good AI]]` resolves ambiguously.

| File | Content | Notes |
|---|---|---|
| `company/Good AI.md` | Full company canon — aliases, offer table, pricing | Canonical; more complete |
| `entities/Good AI.md` | Entity overview with Core Positioning and global-first pivot note | Has unique content not in company version |

**Action required [NEEDS KEV]:** Both pages have substantive content. Confirm which is canonical, merge unique content from the other, then delete the duplicate.

---

### E2 — Dead Links (51 confirmed, carry-over + refined count)

No new dead links since Run 12. Count refined from 43 → 51 by consistent scanning methodology.

#### Group A — Path-style wikilinks in source pages (ingestion artifacts, ~40 links, 5 pages)

These source pages use `[[wiki/folder/pagename]]` or malformed `[[sources/[pagename]]` style links which Obsidian cannot resolve under the current flat-name scheme. All 5 pages originate from an early ingest agent that wrote path-format links and referenced wiki structure (finance/, marketing/, operations/, sales/) that was never created.

| Source Page | Sample Dead Links |
|---|---|
| `Business Plan 2026-27 v2` | `[[wiki/finance/budget-2026-27]]`, `[[wiki/marketing/competitive-brief]]`, `[[wiki/operations/good-ai-deployment-process]]`, `[[wiki/sales/battlecard]]`, `[[wiki/sources/Untitled/launch-direction]]`, `[[sources/[[goodai-sea-businessplan-redraft-2026-05-25]]` (doubly malformed), `[[sources/[company-canon-2026-06]]`, `[[sources/pricing-canon]]`, `[[sources/stale-audit]]` |
| `Company Build Status by Domain` | `[[wiki/finance/_index]]`, `[[wiki/marketing/competitive-brief]]`, `[[wiki/operations/_index]]`, `[[wiki/operations/business-pulse]]`, `[[wiki/operations/goal-tracking]]`, `[[wiki/operations/good-ai-deployment-process]]`, `[[wiki/sales/_index]]`, `[[sources/[company-canon-2026-06]]`, `[[sources/index]]`, `[[sources/memory]]` |
| `Launch Financial Statements` | `[[wiki/finance/_index]]`, `[[wiki/finance/budget-2026-27]]`, `[[wiki/operations/goal-tracking]]`, `[[wiki/sales/battlecard]]`, `[[wiki/sources/Untitled/company-build-status-by-domain]]`, `[[wiki/sources/Untitled/company-canon-2026-06]]`, `[[wiki/sources/Untitled/launch-direction]]`, `[[sources/[[launch-direction]]` (malformed), `[[sources/[financials-2026]]` (malformed), `[[sources/service-list]]`, `[[Kismet Finance]]` |
| `Kismet Feasibility Report Apr2026` | `[[wiki/clients/kismet-finance]]`, `[[wiki/concepts/ai-talent-deficit-australia]]`, `[[wiki/concepts/automations-over-ai]]`, `[[wiki/frameworks/business-process-discovery]]`, `[[wiki/operations/client-onboarding-sop]]`, `[[wiki/sources/Untitled/goodai-funding-pitch-apr2026]]`, `[[sources/pitches/Kismet-Sales-Feasibility-Report-Apr2026]]`, `[[australia-ai-talent-gap-research]]` (slug, wrong case), `[[goodai-market-analysis-apr2026]]` (×2) |
| `Australia AI Talent Gap Research` | `[[wiki/entities/kevin-tan]]`, `[[wiki/entities/trillet-ai]]`, `[[sources/good-ai]]`, `[[sources/wa-sme-research]]`, `[[concepts/ai-talent-deficit-australia]]`, `[[wiki/concepts/ai-talent-deficit-australia]]` (path duplicate), `[[concepts/automations-over-ai]]`, `[[wiki/concepts/automations-over-ai]]` (path duplicate), `[[sources/[australia-ai-talent-gap-research-md]]` (malformed), `[[goodai-sea-businessplan-redraft-2026-05-25]]`, `[[purpose]]` |

**Root cause:** Early ingest agent wrote path-format wikilinks and referenced non-existent structural folders. These source pages are reference material and functionally readable; fixing is medium priority.

**Quick fixes per page:**
- `[[wiki/entities/kevin-tan]]` → `[[Kevin Tan]]`
- `[[wiki/entities/trillet-ai]]` → `[[Trillet]]` (or create stub)
- `[[sources/good-ai]]` → `[[Good AI]]`
- `[[australia-ai-talent-gap-research]]` (slug) → `[[Australia AI Talent Gap Research]]` (casing)
- `[[wiki/clients/kismet-finance]]` → `[[Kismet]]` (concept page exists)
- All `[[wiki/finance/…]]`, `[[wiki/operations/…]]`, `[[wiki/marketing/…]]`, `[[wiki/sales/…]]` links → unlink or defer until those sections are created

#### Group B — Genuinely missing targets (carry-over from Run 10–12)

| Dead Link | Referenced In | Fix |
|---|---|---|
| `[[Kismet Finance]]` | `Launch Financial Statements` | Create stub entity page, or confirm = `[[Kismet]]` |
| `[[purpose]]` | `Australia AI Talent Gap Research` | `purpose.md` exists at vault root outside `wiki/wiki/` scan tree; accept or move |
| `[[_drive-2026-06-08-ingest-queue]]` | Historical lint report section | Remove stale reference in next manual report edit |
| `[[australia-ai-talent-gap-research]]` (slug) | `Kismet Feasibility Report Apr2026` | Page exists as `[[Australia AI Talent Gap Research]]` — fix link casing |
| `[[goodai-sea-businessplan-redraft-2026-05-25]]` | `Australia AI Talent Gap Research`, `Business Plan 2026-27 v2` | Source not ingested; create stub or ingest |
| `[[goodai-market-analysis-apr2026]]` | `Kismet Feasibility Report Apr2026` (×2) | Source not ingested; create stub or ingest |

---

### E3 — Stale Claim in `entities/Good AI.md` Technology Stack *(carry-over from Run 12 — ✅ RESOLVED 2026-07-06)*

**Stale text (was):** *"Voice infrastructure: Trillet ($99/mo Studio, $0.12/min overage) — decision pending vs Retell+Deepgram+Twilio [NEEDS KEV]"*

**Fix applied:** Replaced with confirmed Trillet decision per `concepts/Voice Offer.md` and `entities/Kevin Tan.md`. New text: *"Voice infrastructure: [[Trillet]] ($99/mo Studio, $0.12/min overage). True cost ~$0.30–0.33/min all-in. Vapi eliminated."*

---

### E4 — Stale Launch Date in `entities/Good AI.md` *(NEW — detected Run 13)*

**Today is 2026-07-06.** The Launch Status section reads:
> *"Target launch date: 2026-07-06 (today) — [[Launch Phases July 2026]]"*

The date has passed. The "today" annotation is now incorrect.

**Fix [NEEDS KEV]:** Update Launch Status section to reflect actual launch outcome — did P0 ship? Replace with factual status (e.g., "Soft-launched 2026-07-06" or "Launch delayed — new target TBD").

---

### E5 — Stale Status in `concepts/Launch Phases July 2026.md` *(NEW — detected Run 13)*

**Stale text (in `## Status` section):**
> *"Launch date was today. P0 assumed committed. P1/P2 gates remain open — see [[prd-goodai-voice-site-polish]] and [[Company One Pager]] for remaining blockers."*

This status block was written `as of 2026-07-06` treating launch as same-day. It is now historical. The `[NEEDS KEV]` items (Shopify Payments vs Stripe, Voice Mid minutes, Privacy Policy + ToS, white-label targets) remain unresolved per the page.

**Fix [NEEDS KEV]:** Update `## Status` to reflect post-launch reality. If P0 shipped, mark it. Note actual state of each open item as of today.

---

## 🟡 Warnings

### W1 — Orphan Pages (9 detected, 3 actionable) *(↓1 from Run 12)*

`gitask` is no longer counted as orphan — index reference confirmed. `handoff_latest` resolved — it is referenced from `handoff_20260705_190506.md` and `handoff_20260705_195234.md` (circular within handoffs/ folder; acceptable).

| Page | Path | Classification | Action |
|---|---|---|---|
| `Fractional AI Architect` | `concepts/Fractional AI Architect.md` | **Actionable** | Add `[[Fractional AI Architect]]` in `company/Good AI.md` and `entities/Good AI.md` — carry-over |
| `AIANT Framework (Source)` | `sources/AIANT Framework (Source).md` | **Actionable** | Fix `concepts/AIANT Framework.md` line 57: `[[AIANT Framework]] (source)` → `[[AIANT Framework (Source)]]` — carry-over |
| `WA Local Capability Fund` | `concepts/WA Local Capability Fund.md` | **Actionable** | Add `[[WA Local Capability Fund]]` in `concepts/Grant-Ready Suite.md` — carry-over |
| `T-003` | `tasks/T-003.md` | Expected | Completed task; intentionally standalone |
| `T-004` | `tasks/T-004.md` | Expected | Completed task; intentionally standalone |
| `commit_20260705_190410` | `tasks/commits/…` | Expected | Gitask commit file; intentionally standalone |
| `commit_20260705_195224` | `tasks/commits/…` | Expected | Gitask commit file; intentionally standalone |
| `handoff_20260705_190506` | `tasks/handoffs/…` | Expected | Historical handoff; intentionally standalone |
| `handoff_20260705_195234` | `tasks/handoffs/…` | Expected | Historical handoff; intentionally standalone |

---

## 🔵 Informational

### Frontmatter Gaps (5 genuine gaps — gitask/handoff schema variants excluded)

| Page | Missing Fields | Note |
|---|---|---|
| `Australia AI Talent Gap Research` | `created`, `updated`, `status` (has `last_updated:`) | Source page; malformed `sources:` YAML |
| `Kismet Feasibility Report Apr2026` | `created`, `updated`, `status` (has `last_updated:`) | Source page; malformed `sources:` YAML |
| `Business Plan 2026-27 v2` | `created`, `updated` (has `last_updated:`) | Source page; malformed `sources:` YAML |
| `Company Build Status by Domain` | `created`, `updated` (has `last_updated:`) | Source page; malformed `sources:` YAML |
| `Launch Financial Statements` | `created`, `updated` (has `last_updated:`) | Source page; malformed `sources:` YAML |

**Schema variants (not gaps):** `commit_*`, `handoff_*`, and `handoff_latest` use the gitask operational schema (`date:` instead of `created:`/`updated:`, no `tags:`). Intentional; excluded from this count. Run 12 reported 10 by including these; Run 13 reports 5 to reflect genuine gaps only.

**Note on malformed `sources:` YAML:** These 5 source pages embed `[[...]]` wikilink syntax inside YAML strings, which is invalid YAML and untraversable by Dataview. Root cause: early ingest agent used improper YAML for the `sources:` field. Fix: replace with plain text or remove the field entirely.

---

### Cross-Reference Gaps (10 — expanded in Run 13)

Entities or concepts mentioned by name in a page body without a wikilink. Self-references excluded.

| Page | Missing Wikilink | Priority |
|---|---|---|
| `concepts/AIANT Framework.md` | `[[AIANT Framework (Source)]]` | High — also resolves W1 orphan |
| `concepts/AIANT Framework.md` | `[[Trillet]]` | Medium |
| `concepts/Grant-Ready Suite.md` | `[[WA Local Capability Fund]]` | High — also resolves W1 orphan |
| `concepts/Discovery Framework.md` | `[[WA Local Capability Fund]]` | Medium — reinforces orphan resolution |
| `company/Good AI.md` | `[[Fractional AI Architect]]` | High — also resolves W1 orphan |
| `company/Good AI.md` | `[[Kismet]]` | Medium |
| `entities/Good AI.md` | `[[AIANT Framework]]`, `[[Brand System]]`, `[[Fractional AI Architect]]` | Medium |
| `concepts/Build Offers.md` | `[[goodai.au]]`, `[[Shopify]]`, `[[Kismet]]` | Low |
| `sources/Kismet Feasibility Report Apr2026.md` | `[[Kismet]]` | Low (dead path exists; fix path first) |

---

### Empty Sections (~11 detected)

Most are structural stubs in task files. Actionable subset:

| Page | Empty Heading | Priority |
|---|---|---|
| `Company One Pager` | `## Pricing (from [[Company Canon 2026-06]])` | Medium — one-pager unusable without this |
| `Kismet Feasibility Report Apr2026` | `## 3. Adaptation Options` | Low |
| `T-002` | `## Execution Plan` | Low (task in progress) |
| `gitask` | `## 📖 Command Reference` | Likely false positive — content may follow emoji heading |

---

### Naming Convention Issues (carry-over)

| File | Issue | Suggested Rename |
|---|---|---|
| `sources/goodai-brand-system.md` | Kebab-case | `Good AI Brand System.md` |
| `sources/goodai-design-system.md` | Kebab-case | `Good AI Design System.md` |
| `sources/prd-goodai-voice-site-polish.md` | Kebab-case | `PRD Good AI Voice Site Polish.md` |
| `entities/goodai.au.md` | Lowercase | Acceptable as URL slug — leave as-is |

**Rename note:** `goodai-design-system` is linked from Brand System, goodai.au, T-002, company/Good AI. Rename atomically with link updates. Defer until T-002 sprint completes.

---

### Missing Pages

Concepts or entities referenced across multiple pages with no dedicated wiki page:

| Missing Page | Referenced In | Suggest |
|---|---|---|
| `AI Talent Deficit Australia` | `Australia AI Talent Gap Research`, `Kismet Feasibility Report Apr2026` | Create `concepts/AI Talent Deficit Australia.md` (seed) |
| `Automations Over AI` | `Australia AI Talent Gap Research`, `Kismet Feasibility Report Apr2026` | Create `concepts/Automations Over AI.md` (seed) |
| `Kismet Finance` | `Launch Financial Statements` | Create `entities/Kismet Finance.md` or confirm = `[[Kismet]]` |
| `goodai-market-analysis-apr2026` | `Kismet Feasibility Report Apr2026` (×2) | Ingest source or create stub `sources/Good AI Market Analysis Apr2026.md` |

---

### Index Check

Index references 52 pages. No stale entries detected — all wikilinks in `index.md` resolve to existing page stems.

**Index count note:** Index header says "52 pages total" — consistent with physical file count. The `Good AI` stem collision means Obsidian sees 51 unique addressable pages, not 52.

---

### Empty Directories

No content in: `decisions/`, `questions/` (noted in index as "awaiting"). No change since Run 10.

---

## Status of Optional Mechanisms

| Mechanism | Status | Reason |
|---|---|---|
| DragonScale Address Validation | Not active | `scripts/allocate-address.sh` and `.vault-meta/` absent |
| Semantic Tiling | Not active | `scripts/tiling-check.py` absent |

---

## Action List (Priority Order — Updated Run 13)

1. **[NEEDS KEV — HIGH]** Resolve `Good AI` duplicate: review `entities/Good AI.md` for unique content (global-first pivot note, Core Positioning), merge into `company/Good AI.md`, delete `entities/Good AI.md`.
2. **[NEEDS KEV — HIGH]** Update launch status: `entities/Good AI.md` and `concepts/Launch Phases July 2026.md` have past-dated "today" references from 2026-07-06. Update to reflect actual post-launch state. *(NEW — Run 13)*
3. **[NEEDS KEV — HIGH]** Re-base financial projections — Kismet channel dead; Y1 figures unreliable. See `concepts/Kismet.md`, `concepts/Lead Engine.md`.
4. **[NEEDS KEV — MEDIUM]** Populate `Company One Pager → ## Pricing` section (Voice Mid tier minutes; T-002 live status + brand palette).
5. **[AGENT — HIGH]** Fix stale claim in `entities/Good AI.md` Technology Stack: remove "[NEEDS KEV]" and Retell/Deepgram/Twilio alternatives; update to confirmed Trillet decision. *(carry-over from Run 12)*
6. **[AGENT — HIGH]** Create stub entity page for `Kismet Finance`, or confirm it maps to `[[Kismet]]` and update links in `Launch Financial Statements`.
7. **[AGENT — HIGH]** Fix `[[AIANT Framework]] (source)` → `[[AIANT Framework (Source)]]` in `concepts/AIANT Framework.md` — resolves W1 orphan.
8. **[AGENT — MEDIUM]** Add `[[Fractional AI Architect]]` link from `company/Good AI.md` and `entities/Good AI.md` — resolves W1 orphan.
9. **[AGENT — MEDIUM]** Add `[[WA Local Capability Fund]]` link from `concepts/Grant-Ready Suite.md` and `concepts/Discovery Framework.md` — resolves W1 orphan.
10. **[AGENT — MEDIUM]** Fix `[[australia-ai-talent-gap-research]]` → `[[Australia AI Talent Gap Research]]` in `sources/Kismet Feasibility Report Apr2026.md`.
11. **[AGENT — MEDIUM]** Create 2 missing concept stubs: `AI Talent Deficit Australia` and `Automations Over AI` (seed status, 3–4 lines each).
12. **[AGENT — LOW]** Add missing wikilinks for cross-reference gaps: `[[Trillet]]` in AIANT Framework; `[[Kismet]]` in Build Offers and company/Good AI; `[[goodai.au]]` and `[[Shopify]]` in Build Offers.
13. **[AGENT — LOW]** Rename 3 kebab-case source files to Title Case (after T-002 sprint completes — atomic rename + relink).
14. **[BACKLOG]** Ingest `goodai-sea-businessplan-redraft-2026-05-25` — referenced in 3 source pages.
15. **[BACKLOG]** Bulk-update ~40 path-style dead links in 5 source pages to flat names (or accept as legacy).
16. **[INFO]** Export remaining missing Google Drive docs to `03/sources/` and re-run ingest.

---

## Auto-Fixed History (all runs)

| Fix | Run | Status |
|-----|-----|--------|
| `hot.md` frontmatter — added `status`, `created`, `tags` | Run 1 | ✅ Persisted |
| `index.md` rebuild — added missing sections | Run 2 | ❌ Did NOT persist |
| (nothing) | Runs 3–6 | — |
| AIANT Framework renamed; 4 dead links fixed; 7 pages created; 5 sources ingested; index.md rebuilt (52 pages) | Run 7 | ✅ Persisted |
| `hot.md → Recent Context` populated | Run 10 | ✅ Persisted |
| (nothing — automated, report-only) | Runs 11–15 | — |
