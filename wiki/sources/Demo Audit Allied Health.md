---
type: source-summary
title: "Demo Audit Allied Health"
created: 2026-07-19
updated: 2026-07-20
tags: [source, deliverable, client-facing, audit, allied-health, demo, good-ai]
status: ingested
source_file: .raw/sources/demo-audit-allied-health.md
source_of_record: deliverables/demo-audit-allied-health.md
---

# Demo Audit Allied Health

*AI Readiness & Opportunity Audit — Demonstration Edition.* Source of record: `deliverables/demo-audit-allied-health.md` (routed to `.raw/sources/demo-audit-allied-health.md`). Prepared by [[Kevin Tan]], 17 July 2026. The worked demonstration of [[AI Readiness Audit]] — the artifact a prospect reads to see what they'd actually receive.

> [!note] Demonstration status
> Composite **fictional** practice. No real client data. All sector statistics drawn from cited public sources. Subject profile: "Composite Physiotherapy & Podiatry Group" — 3 clinics, Perth northern suburbs, ~22 staff (14 clinicians, 8 admin), Cliniko-class practice-management software, predominantly private billing (sports, workers comp, corporate contracts), minor NDIS exposure.

**Scope statement, verbatim from the source:** operational assessment only, **not legal advice**; regulatory items are risk flags for the practice's own legal adviser. This is the [[Australian AI Compliance Triad 2026]] boundary held in a live client document — the same boundary [[sources/Engagement Terms]] §6 enforces contractually.

## The governing discipline

*"Nothing is recommended until the gaps are named, nothing is phased until the foundation is priced, and nothing is priced that the client doesn't need."*

## Phase 1 — Gap audit

Five [[Information Silos]] identified:

| # | Silo | Why it matters |
|---|---|---|
| 1 | No inventory of where patient data actually flows (intake forms, email, SMS reminders, telehealth recordings) | Health information is "sensitive information" under the *Privacy Act 1988* (Cth) — you cannot govern what you haven't mapped |
| 2 | Staff already pasting "de-identified-ish" notes into overseas-hosted consumer chatbots | Cross-border disclosure (APP 8) applies; *"de-identified-ish is rarely de-identified"* — the [[Shadow AI Footprint]] |
| 3 | Privacy policy last reviewed pre-2025 | Statutory tort for serious invasion of privacy commenced **10 June 2025** — patients can sue directly, separate from any [[OAIC]] complaint |
| 4 | No data-breach response plan | Notifiable Data Breaches scheme applies to health information; the plan must exist *before* an incident |
| 5 | No-show and cancellation data exists but has never been analysed | The cheapest revenue-recovery dataset the practice already owns |

The [[Five Questions Rule]] — exactly five, always:

1. Which systems store or transmit patient health information, and which are hosted outside Australia?
2. Are any staff using personal AI-tool accounts for work involving patient or business information?
3. When was your privacy policy last reviewed, and does it address automated decision-making? *(New APP disclosure rule for automated decision-making takes effect **10 December 2026**.)*
4. What is your documented process if patient data is breached tomorrow — who does what, in what order?
5. What are your current no-show and late-cancellation rates per practitioner, per site?

**Circuit-breaker:** Phases 2-3 are built on stated assumptions where answers are pending. Each assumption is labelled and priced for risk — *never silently absorbed*. This is the same guard specified in [[sources/SMB AI Opportunity Audit Skill]], here shown operating in client-facing prose.

## Phase 2 — [[Three-Phase AI Roadmap]] with prices

**Phase 1 — Data Hygiene** (total ~$2,600-3,900 ex GST)
- Patient-data flow map + privacy risk scan, 13 APP touchpoints, findings referred to the practice's lawyer — $1,200-1,800
- Privacy policy currency check vs the 10 Dec 2026 automated-decision rule; auditor flags, lawyer amends — $300-500 (flag only)
- Staff AI-use policy: approved tools, banned practices, patient-data rules — $800-1,200

**Phase 2 — Internal Automation**
- Admin-burden baseline + automation of top three repetitive workflows (recalls, referral letters, intake triage) — $4,000-7,000; claimed recovery 4-6 clinician-hours/week per FTE on targeted tasks
- No-show analytics: reminder timing + overbooking rules from the practice's own data — $2,500-4,000

**Phase 3 — External AI** (only when 1 and 2 are stable)
- AI-assisted clinical note drafting, Australian-hosted or APP 8-compliant, clinician-verified — $3,000-5,000 setup + per-seat; claimed 30-50% reduction in note time
- Website intake & FAQ assistant, no clinical advice, escalation-guarded — $3,500-6,000

## Phase 3 — Decision package

**[[Recommendation Memo]]** — issue: unpriced regulatory exposure plus unmeasured admin drag, while staff interest in AI outpaces governance. Recommendation: fund Phase 1 immediately, then Phase 2 against a measured baseline, defer all client-facing AI. Implementation: ~3 weeks elapsed for Phase 1, ≈2 hrs clinician interview time; Phase 2 runs 4-6 weeks with one admin champion per site. Risk framing: *"Doing nothing is the expensive option — the deadlines do not move."*

**Lean proposal** — [[Lean Proposal Logic]] executed end to end: acknowledges the situation, corrects the popular ask (*"a patient-facing chatbot… would sit on an unmapped foundation and create liability, not value"*), offers the lean path at roughly 70% of the goal for a third of the cost, closes on long-term efficiency over setup fee. It talks a $10,000+ build **down** to ~$9,000 of sequenced work — and makes lawyer-readiness a by-product rather than a line item.

> [!gap] Secondary attributions — flagged, not laundered
> Every statistic here is cited *via an intermediary*, not from the primary body. Recorded as the source states them: allied health admin ~9 hrs/week, 60% high stress, 45% raised documentation-error risk — **AHPA survey 2021 via Perci Health**. Privacy Act reform timeline and APP guidance — **OAIC via PracticePrivacy, 2025**. AI professional-obligations guidance — **[[AHPRA]] via Perci Health, Jul 2025**. Before this document goes to a real prospect, the primary sources should be retrieved and cited directly. Relevant to the [[NotebookLM Trust Decision]] receipts rule and the T-006 publish gate.

## Good AI relevance

The conversion asset for the [[Allied Health SMB Vertical]] and the proof-of-depth behind [[AI Readiness Audit]]. Sits above [[sources/NotebookLM Workshop One-Pager]] on the [[Workshop Wedge Offer Ladder]] — the workshop fee credits into this audit. Demonstrates [[Diagnostic Discovery]] discipline and the operational-not-legal posture that defines [[Good AI]] positioning.

## Related

[[AI Readiness Audit]] · [[Information Silos]] · [[Five Questions Rule]] · [[Three-Phase AI Roadmap]] · [[Recommendation Memo]] · [[Lean Proposal Logic]] · [[Diagnostic Discovery]] · [[Allied Health SMB Vertical]] · [[Workshop Wedge Offer Ladder]] · [[Shadow AI Footprint]] · [[Australian Privacy Reforms 2025-26]] · [[Australian AI Compliance Triad 2026]] · [[AHPRA]] · [[AHPA]] · [[OAIC]] · [[sources/Engagement Terms]] · [[sources/NotebookLM Workshop One-Pager]] · [[sources/SMB AI Opportunity Audit Skill]] · [[Good AI]] · [[Kevin Tan]]
