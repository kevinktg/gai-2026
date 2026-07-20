---
type: source-summary
title: "Company Build Status by Domain"
created: 2026-07-06
updated: 2026-07-20
tags: [source, build-status, domains, register, canon, good-ai]
status: ingested
source_file: .raw/company-build-status-by-domain.md
source_of_record: "Company-Core-june-2026/COMPANY-BUILD-STATUS-by-domain.md, 2026-06-15"
---

# Company Build Status by Domain

Register of which business-function domains are canon-grade and which are stale, empty, or thin. Dated **2026-06-15**. The honest self-audit of what [[Good AI]] actually has built versus what it claims.

Legend: ✅ deep/canon · ◐ drafted but STALE · ◔ partial/in-use · ☐ not started

| Domain | Status | Notes |
|---|---|---|
| Finance | ✅ **deep** | [[Financials 2026]], P&L/cashflow, pricing model, grants |
| Governance / Standard | ✅ **new & strong** | Contract, COPS, [[ISO 42001]] charter, [[Company Canon 2026-06]] |
| Brand & voice | ✅ voice · ◔ no formal design-system doc | see [[Design System Gap]] |
| **Operations** | ◐ **STALE** | built ~May on the 7-tier/Kismet model; needs refresh to canon |
| **Marketing** | ◐ scattered/partial | raw material exists; no clean refreshed run; SEA launch on old model |
| **Sales** | ◔ partial | **no current playbook — Kismet was "the channel" and is now dead** |
| Product | ◔ partial | no PRD/roadmap |
| Productivity | ◔ in-use | tasks, memory, dispatch — operational layer |
| Engineering | ◔ infra documented · ☐ no eng discipline | no post-mortems or scrutiny passes |
| Data | ◔ partial | DQ methodology, financials/analytics |
| Legal | ◔ drafts only | privacy policy + ToS — **need lawyer** |
| HR / People | ☐ not started | solo; VA hire only flagged in capacity plan |

> [!key-insight] The stale domains are stale for one reason
> Operations, Marketing, and Sales are all degraded by the **same event** — they were built on the 7-tier/Kismet model, and [[Kismet Channel Removal Decision]] invalidated the channel underneath them. Sales is the worst hit: it has no playbook at all, because the playbook *was* the channel. [[Lead Engine]] is the replacement architecture but no operational sales process has been written against it.
>
> Same root cause as the defects in [[sources/Launch Financial Statements]] and [[sources/Good AI Market Analysis Apr2026]]. One dead partnership is still propagating through four domains.

## Extraction order (verbatim from source)

1. **Refresh the stale** — Operations + Marketing. Highest leverage; material exists but sits on a superseded model.
2. **Fill the thin** — sales playbook, product roadmap, design-system doc.
3. **Extract as-is** — Finance + Governance. Already canon-grade; lift straight in.
4. **Defer the empty** — HR/People until an actual hire.

## The financial-services arsenal

Kev's correction on the source, 2026-06-15: this is not one finance plugin but a **~19-plugin financial-services arsenal covering the full value chain** — research (equity-research, market-researcher, S&P Global, LSEG), deal-making (investment-banking, private-equity, pitch-agent), modelling, accounting and close (month-end-closer, fund-admin, GL-reconciler, statement-auditor), wealth and advisory, compliance (KYC-screener, earnings-reviewer).

Only `finance` is used for Good AI's own books. **Everything else is a financial-services arm that could be activated or sold.** Decision deferred — *"it is an asset, not a sideshow."* This is the largest unexploited asset named anywhere in the vault and it has no monetization page. `[NEEDS KEV: does the FS arsenal become an offer, a partnership, or stay dormant?]`

> [!contradiction] Register may lag the files it assesses
> The source flags this itself: it is dated 2026-06-15 and marks Operations and Marketing STALE, but several operations and marketing documents were written afterward to the refreshed canon. **Verify per file before treating those domains as uniformly stale.** Carried forward unresolved.

## Relationship to the sibling page

`wiki\sources\Company Build Status.md` is a **separate, shorter source** (`.raw/company-build-status.md`, 797 b) — not a duplicate of this one, despite currently carrying this page's title and H1. Two distinct registers; one mislabelled. Fix the title on the short page rather than merging.

## Open items implied

Sales playbook (post-Kismet) · product PRD + roadmap · design-system doc ([[Design System Gap]]) · operations refresh verification · privacy policy + ToS to a lawyer.

## Related

[[Company Canon 2026-06]] · [[sources/Company Build Status]] · [[Financials 2026]] · [[sources/Launch Financial Statements]] · [[ISO 42001]] · [[Design System Gap]] · [[Brand System]] · [[Kismet Channel Removal Decision]] · [[Lead Engine]] · [[Marketing SOP]] · [[Sales SOP]] · [[Operations SOP]] · [[sources/Good AI Market Analysis Apr2026]] · [[Good AI]] · [[Kevin Tan]]
