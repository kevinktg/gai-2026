---
title: Company Build — Status by Domain (plugins × what we have)
type: source-summary
tags: [build-status, domains, plugins, register, good-ai, 2026-06, canon]
sources: ["[[sources/[company-canon-2026-06]]]]", "[[sources/index]]", "[[sources/memory]]]"]
last_updated: 2026-07-01
status: draft
---

# Company Build — Status by Domain

Source: `Company-Core-june-2026/COMPANY-BUILD-STATUS-by-domain.md` · last_updated 2026-06-15

---

## Domain status matrix

**Legend:** ✅ deep/canon-grade · ◐ drafted but STALE · ◔ partial/in-use · ☐ not started

| Domain | Plugin | Status | Notes |
|---|---|---|---|
| Finance | `finance` / `financial-analysis` | ✅ **deep** | financials-2026, P&L/Cashflow CSV, pricing-model, grants |
| Governance / Standard | *(new)* | ✅ **new & strong** | Contract, COPS, ISO 42001 Charter, COMPANY-CANON |
| Brand & voice | `brand-voice` / `design` | ✅ voice canon · ◔ no formal design-system doc | Voice guide, brand-review, Good AI Design System |
| Operations | `operations` | ◐ **STALE** | Built ~May on 7-tier/Kismet model; needs refresh to canon |
| Marketing | `marketing` | ◐ scattered/partial | Raw material yes; no clean refreshed run; SEA-launch on old model |
| Sales | `sales` | ◔ partial | No current playbook; Kismet was the "channel" — now dead |
| Product | `product-management` | ◔ partial | No PRD/roadmap via PM plugin |
| Productivity | `productivity` | ◔ in-use | TASKS, MEMORY, DISPATCH — operational layer |
| Engineering | `9arm-skills` | ◔ infra-documented · ☐ no eng-discipline | Infra in projects/; no post-mortems/scrutiny passes |
| Data | `data` | ◔ partial | DQ-methodology concept, financials/analytics |
| Legal | `small-business` (contract-review) | ◔ drafts only | Privacy policy + ToS — need lawyer |
| HR / People | `small-business` (job-post-builder) | ☐ not started | Solo; VA-hire only flagged in capacity-plan |

> [!contradiction] LEGATUS-phase files may be ahead of this register
> This source (dated 2026-06-15) assesses Operations + Marketing as STALE. However, [[wiki/operations/good-ai-deployment-process]], [[wiki/operations/business-pulse]], and [[wiki/marketing/competitive-brief]] were written in the July 2026 LEGATUS session to the refreshed canon model. Those files may already be canon-grade. Verify per-file before treating Operations/Marketing as uniformly stale.

---

## Suggested extraction order (verbatim from source)

1. **Refresh the stale** — Operations + Marketing. Highest leverage; material exists but on superseded model.
2. **Fill the thin** — Sales playbook, Product roadmap, Design-system doc.
3. **Extract as-is** — Finance + Governance. Already canon-grade; lift straight in.
4. **Defer the empty** — HR/People until you actually hire.

---

## The financial-services arsenal (19 plugins — sellable capability)

> Correction (Kev 2026-06-15): This is not just one finance plugin — it's a **~19-plugin financial-services arsenal covering the full value chain**.

| Group | Plugins |
|---|---|
| Research | `equity-research`, `market-researcher`, `sp-global`, `lseg` |
| Deal-making | `investment-banking`, `private-equity`, `pitch-agent` |
| Modelling | `model-builder`, `financial-analysis` |
| Accounting & close | `finance`, `month-end-closer`, `fund-admin`, `gl-reconciler`, `statement-auditor` |
| Wealth & advisory | `wealth-management`, `meeting-prep-agent`, `valuation-reviewer` |
| Compliance | `kyc-screener`, `earnings-reviewer` |

**Own-ops use:** `finance` (Good AI's own books). **Everything else** = a financial-services arm that could be activated or sold. Decision deferred — but it is an asset, not a sideshow.

---

## Knowledge layers

- **Add-on layer:** Anthropic skills (`docx`, `pptx`, `pdf`, `xlsx`, `frontend-design`, `writing`, `brainstorming`, `skill-creator`) — cross-cutting toolbox; any plugin can output to any format
- **Substrate layer:** `llm-wiki` / `claude-obsidian` — index/encode/retrieve; the wiki way

---

## Open work items implied by this register

- Sales playbook (thin domain — no playbook exists post-Kismet)
- Product PRD + roadmap (◔ partial only)
- Design-system doc (◔ no formal doc)
- Operations refresh verification (check LEGATUS files vs stale assessment)
- Legal: Privacy Policy + ToS to lawyer

---

## Connections

- [[wiki/operations/_index]] — operations domain; check vs stale flag
- [[wiki/marketing/competitive-brief]] — marketing; check vs stale flag  
- [[wiki/sales/_index]] — sales domain; thin
- [[wiki/finance/_index]] — finance; canon-grade
- [[wiki/operations/goal-tracking]] — OKR tracking
