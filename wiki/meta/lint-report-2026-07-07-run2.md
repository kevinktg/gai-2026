---
type: meta
title: "Lint Report — Run 26 (2026-07-07, post T-007)"
created: 2026-07-07
updated: 2026-07-07
tags: [meta, lint, health-check]
run: 26
previous_run: "meta/lint-report-2026-07-07.md"
---

# Lint Report — Run 26 (2026-07-07, post T-007)

**Scheduled task:** update-wiki (automated, non-interactive)
**Operator:** Cowork/Claude
**Previous run:** Run 17 (2026-07-07) — 56 dead links, 6 orphans, 0 stale claims
**DragonScale:** NOT active → address validation skipped
**Semantic tiling:** NOT active → skipped

---

## Summary

| Metric | Run 17 (pre T-007) | Run 26 (post T-007) | Delta |
|---|---|---|---|
| Total pages | 66 | 76 | +10 (T-007 ingest) |
| Dead links | ~56 | ~75 | +~19 (new in index.md — see below) |
| Orphan pages | 6 | **1** | ✅ -5 resolved, +1 new |
| Frontmatter gaps | ~5 | ~5 | unchanged |
| Empty sections | ~8 | ~8 | unchanged |
| Duplicate filenames | 1 | 1 | unchanged |
| Stale claims | 0 | 0 | unchanged |

---

## Auto-Fixed This Run

None. Lint is read-only. Findings are documented below.

---

## Pages Added (T-007, Runs 20–25)

10 new pages added since Run 17:

**Source summaries:**
- `sources/Kismet AI Strategy Lineage.md` — 7 Kismet docs Mar–May 2026; B2B Referral Hub, Diagnostic Discovery origins
- `sources/Marketing SOP.md` — 8-week campaign cycle; brand promise "Knock off early"
- `sources/Sales SOP.md` — lead→close motion; Kismet firewall; 20% discount = testimonial rights
- `sources/Pre-Engagement Discovery SOP.md` — **seed stub** (source .docx binary unreadable; R10)
- `sources/Good AI SEA Business Plan Redraft.md` — canonical pricing/compliance/SLA; 7 tiers $149–$499; ISO 42001; Trillet entity name discrepancy
- `sources/Operations SOP.md` — post-sale delivery; 48h deploy SLA; P1/P2/P3; Kevin R+A

**Concepts:**
- `concepts/B2B Referral Hub.md` — Kismet-originated upstream supplier model; reusable
- `concepts/Application-Ready Client.md` — unit of value in B2B Referral Hub
- `concepts/Diagnostic Discovery.md` — Traffic Light Report + G.U.A.R.D.I.A.N.S. memory; portable offer candidate
- `concepts/ISO 42001.md` — **seed stub** (Kev's AI Management Systems certification; needs expansion)

**Entity pages updated:**
- `entities/Trillet.md` — compliance certs added (SOC2II, ISO27001, HIPAA, GDPR, TCPA, AU residency), SLA resolved at 99.97%, company name discrepancy flagged [NEEDS KEV]
- `concepts/Kismet.md` — added Kismet AI Strategy Lineage as first cross-reference

---

## Orphan Pages

**Run 17 orphans — all RESOLVED in this batch (via new index.md bare-format links):**
- ~~`concepts/Fractional AI Architect.md`~~ → now linked from index.md `[[Fractional AI Architect]]` ✅
- ~~`concepts/WA Local Capability Fund.md`~~ → now linked from index.md `[[WA Local Capability Fund]]` ✅
- ~~`sources/AIANT Framework (Source).md`~~ → now linked from index.md `[[AIANT Framework (Source)]]` ✅
- ~~`tasks/T-001.md`~~ → now linked from index.md `[[T-001]]` ✅
- ~~`tasks/T-003.md`~~ → now linked from index.md `[[T-003]]` ✅
- ~~`tasks/T-004.md`~~ → now linked from index.md `[[T-004]]` ✅

**New orphan (1):**
- `sources/Pre-Engagement Discovery SOP.md` — its only index.md link is `[[sources/Pre-Engagement Discovery SOP]]` (path-style, dead). No content pages link to it yet. **Suggest:** add bare wikilink from `[[Sales SOP]]` → Related section, or fix index.md link format.

---

## Dead Links

### Carry-forward: ~56 links in old source pages

Source summary pages from T-003/T-004 era (created 2026-07-06) use `[[wiki/...]]`-prefixed wikilinks that do not resolve in a bare Obsidian vault. Example: `[[wiki/concepts/perth-sme-ai-market-sizing]]`. These 56 links have been present since Run 16 and remain unfixed.

**Recommendation:** [NEEDS KEV] — decide on bulk find-replace or accept as-is. A global `[[wiki/` → `[[` replace would fix all 56 in one pass.

### New: ~19 path-style links in index.md (introduced T-007 update)

The T-007 index.md update followed the same path-style pattern used in the T-005/T-006 batch sections, introducing new dead links in the following sections:

**SOPs section (4 dead links):**
- `[[sources/Marketing SOP]]` → should be `[[Marketing SOP]]`
- `[[sources/Sales SOP]]` → should be `[[Sales SOP]]`
- `[[sources/Pre-Engagement Discovery SOP]]` → should be `[[Pre-Engagement Discovery SOP]]`
- `[[sources/Operations SOP]]` → should be `[[Operations SOP]]`

**T-007 batch summary (6 dead links):**
- `[[sources/Kismet AI Strategy Lineage]]` → should be `[[Kismet AI Strategy Lineage]]`
- `[[sources/Marketing SOP]]` → (same as above)
- `[[sources/Sales SOP]]` → (same as above)
- `[[sources/Pre-Engagement Discovery SOP]]` → (same as above)
- `[[sources/Good AI SEA Business Plan Redraft]]` → should be `[[Good AI SEA Business Plan Redraft]]`
- `[[sources/Operations SOP]]` → (same as above)

**T-006 batch summary (5 dead links — pre-existing):**
- `[[sources/Good AI Market Analysis Apr2026]]`
- `[[sources/Good AI Investor Pitch Apr2026]]`
- `[[sources/Good AI Competitive Analysis Apr2026]]`
- `[[concepts/perth-sme-ai-market-sizing]]`
- `[[concepts/hire-vs-automate-economics]]`

**T-005 batch summary (8 dead links — pre-existing):**
- `[[concepts/Voice Operating Layer]]`
- `[[concepts/Three-Tier Trust Framework]]`
- `[[concepts/PRIS Act Scope Correction]]`
- `[[concepts/SME Agentic Automation Architecture]]`
- `[[sources/Voice Agent Architecture Deep Dive]]`
- `[[sources/Good AI Market Strategy Refinement]]`
- `[[sources/SME Automation Strategy Research Plan]]`
- `[[sources/Pricing Canon Service List]]`

**Note:** The Concepts section of index.md uses bare format (correct) for all listed concepts. The dead links are confined to the batch summary sections and the SOPs section. These sections can be safely auto-fixed (format-only change, no content deletion).

---

## T-007 Page Link Integrity (Spot-Check)

Pages sampled: Kismet AI Strategy Lineage, Marketing SOP, Sales SOP, Operations SOP, Pre-Engagement Discovery SOP, B2B Referral Hub, Diagnostic Discovery, ISO 42001.

**Result: No dead links found in any T-007 page.** All wikilinks use bare format and resolve to existing pages. All cross-references between the SOP chain (Marketing → Sales → Operations) are correctly linked.

**Cross-link summary:**
- `[[Marketing SOP]]` ← Sales SOP, Operations SOP ✅
- `[[Sales SOP]]` ← Marketing SOP, Operations SOP, B2B Referral Hub ✅
- `[[Operations SOP]]` ← Sales SOP, Marketing SOP ✅
- `[[B2B Referral Hub]]` ← Kismet AI Strategy Lineage, Diagnostic Discovery, index.md ✅
- `[[Application-Ready Client]]` ← Kismet AI Strategy Lineage, B2B Referral Hub, Diagnostic Discovery ✅
- `[[Diagnostic Discovery]]` ← Kismet AI Strategy Lineage, B2B Referral Hub ✅
- `[[ISO 42001]]` ← Good AI SEA Business Plan Redraft (source), index.md ✅

---

## Stale Claims

None detected. T-007 pages are all dated 2026-07-07. The Trillet SLA stale claim from Run 16 was resolved in this batch (99.97% is canonical per SEA Business Plan). The Trillet company name discrepancy is flagged as [NEEDS KEV R-K5], not a stale claim.

---

## Seed Stubs (Needs Expansion)

Two new pages are seed stubs with minimal content:

1. **`sources/Pre-Engagement Discovery SOP.md`** `[NEEDS KEV R10]`
   - Source: `.docx` binary — text not extractable by agent
   - Currently contains only inferred metadata and companion SOP context
   - Action: Extract text from `pre-engagement-discovery-sop.docx` and expand

2. **`concepts/ISO 42001.md`** `[NEEDS KEV]`
   - Contains standard definition and known credential (Kev certified)
   - Missing: Whether certification is actively marketed; whether it appears in Voice Offer / Build Offers positioning; whether it belongs in Pricing Canon
   - Action: Review and expand; update commercial positioning

3. **G.U.A.R.D.I.A.N.S. schema** — referenced in `concepts/Diagnostic Discovery.md` but field definitions not documented
   - Action: Locate schema definition in Kismet source docs and create or expand stub

---

## Missing Cross-References

The following tools/systems are mentioned in T-007 source pages as plain text but not wikilinked (no entity pages exist for them):

- `n8n` — mentioned in Kismet AI Strategy Lineage as canonical workflow platform
- `Notion` — mentioned as canonical project/CRM tool in Kismet stack
- `JustCall` — mentioned as canonical comms platform in Kismet Phase 3 stack
- `Airtable` / `Make.com` — mentioned as superseded (pre-pivot) tools

**Recommendation:** Low priority — these are tool references in a dead channel context. Create entity stubs only if n8n or Notion become active Good AI infrastructure.

---

## Frontmatter Gaps

~5 pages with missing frontmatter fields (carry-forward from Run 16/17). Exact list not re-enumerated this run; unchanged from prior lint. The T-007 pages all have correct frontmatter (type, title, status, created, updated, tags).

---

## Empty Sections

~8 empty section headings across older pages (carry-forward from Run 16/17). In addition:

**Empty directories** (new observation):
- `wiki/decisions/` — no content files
- `wiki/intel/` — no content files
- `wiki/monetization/` — no content files
- `wiki/questions/` — no content files
- `wiki/stakeholders/` — no content files

These directories are expected to be populated as the company matures. No action required now.

---

## Duplicate Filename

**`Good AI`** exists in two locations:
- `company/Good AI.md`
- `entities/Good AI.md`

`[[Good AI]]` wikilink is ambiguous — Obsidian resolves to one file and ignores the other. One is likely a stub or duplicate.

**Recommendation:** [NEEDS KEV] — determine which is canonical and delete/redirect the other.

---

## Index.md Health

**Positive:** The index.md Concepts section uses bare wikilinks for all 16 concept pages ✓. Tasks section uses bare wikilinks for T-001 through T-004 ✓. This resolved all 6 prior orphans.

**Issue:** The Sources and SOPs batch summary sections use path-style wikilinks that are dead. These are in the human-readable historical log sections of index.md and do not affect Obsidian navigation if users access pages directly — but they do prevent link-graph-based navigation.

**Safe to auto-fix** (interactive session): Replace all `[[sources/X]]` → `[[X]]` and `[[concepts/X]]` → `[[X]]` in the batch summary sections of index.md. Approximately 19 occurrences. This is a format-only change with no content impact.

---

## Recommended Next Actions

**For Kev:**
1. Extract `pre-engagement-discovery-sop.docx` text (R10) — expand the seed stub
2. Decide ISO 42001 commercial positioning — should it appear in Voice Offer / Build Offers / Pricing Canon?
3. Resolve Trillet company name discrepancy (Zerodue AI Pty Ltd vs Trillet AI Pty Ltd) [NEEDS KEV R-K5]
4. Decide on bulk dead-link normalisation (global `[[wiki/` → `[[` replace across source pages)
5. Resolve Good AI duplicate filename (company/ vs entities/)
6. Confirm G.U.A.R.D.I.A.N.S. schema definition (locate in Kismet docs)

**Automated next run:**
- Fix index.md path-style links in batch summary sections (safe auto-fix: format only)
- Add `[[Pre-Engagement Discovery SOP]]` inbound link from Sales SOP related section (resolves orphan)
- Run defuddle pass when URLs are queued in hot.md or log.md
