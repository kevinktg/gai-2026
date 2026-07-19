---
title: Good AI Market Strategy Refinement (2026-06-03)
type: source-summary
tags: [source, strategy, pricing, positioning, trades, grants, trust-framework, current]
sources: ["[[sources/06032026-good-ai-australia-market-strategy-refinement-docx]]]]", "[[sources/good-ai]]", "[[concepts/three-tier-trust-framework]]", "[[concepts/pris-act-scope-correction]]", "[[sources/pricing-model]]", "[[sources/trillet-ai]]]"]
last_updated: 2026-06-08
---

# Good AI Market Strategy Refinement (2026-06-03)

**Raw:** `sources/strategy/06032026 - Good AI Australia Market Strategy Refinement.docx` · **current** (06-03, post-cutoff) · ingested 2026-06-08. The single most decision-grade strategy doc in the vault — pressure-tested with confidence scores. **Newer than the SEA plan → overrides it on conflicts.**

## 1. PRIS → voluntary trust framework (validated 10/10)

Confirms [[wiki/concepts/pris-act-scope-correction]]: PRIS Act exempts private SMEs (confidence **10/10**, verified against WA Govt statutory publications). Fix = the [[wiki/concepts/three-tier-trust-framework|Three-Tier Trust Framework]] (Standard / Premium / Sovereign). WA SME market = **238,907** active businesses (Jun 2024).

## 2. Positioning — counter the fear, don't oversell

> [!key-insight] "Supportive assistant, not replacement"
> **CBA (Aug 2025)** re-hired 45 service staff after its AI voice-bot failed publicly → Perth SMEs are risk-averse, "see-to-believe", "if it ain't broke". **Qantas breach (Oct 2025, 5–6M records)** raised "vishing" (voice-clone fraud) anxiety. Frame Good AI as a **supportive admin assistant that catches missed leads**, template-based and predictable — never a human replacement. The **Sovereign tier** (AU-only AWS Sydney) is the direct answer to vishing/data-leak fear.

## 3. Competitive pricing calibration (corrects old assumptions)

> [!contradiction] Advisync is NOT $149
> Old planning assumed **Advisync = $149/mo** (low-cost competitor). **Verified 2026: Advisync Starter = $497/mo + $500 setup + 3-mo min.** → Good AI's **$149 Basic is a DISRUPTIVE mid-market entry, not underpriced.**

- **GreenDaisy $47/mo** — text/web automation, NOT voice. Differentiate on modality.
- **Augmented4.ai $299/mo** — real-estate voice. Good AI **Property Pro $499** sits 40% higher, defended by in-person onboarding (South Perth/Como/Vic Park, ~$350 value), local number porting, staff training, <2hr local support, WA property-DB integrations.
- Good AI **$149 Basic = 800 included minutes** vs virtual receptionists charging ~$170 for 75 calls.

> [!contradiction] $149 tier minutes conflict
> This doc: **$149 Basic = 800 min.** Launch checklist / SEA plan: **$149 "Business Starter" = 300 min.** Reconcile before publishing (see [[wiki/pricing-model]]). Newer (this doc) = 800 min.

## 4. Platform margin — MUST be Trillet, not Vapi (CFO-decisive)

> [!key-insight] Vapi makes the $149 tier lose money
> **Trillet $0.09–0.12/min** all-inclusive vs **Vapi $0.30–0.33/min** true cost (after STT+LLM+TTS+telephony stacking). On Vapi the **$149 tier loses ~$99/mo/client**; even $499 Pro = 0.6% margin. **Trillet → 46.3% Basic / 67.9% Pro gross margin.** Decision settled: Trillet is the backend. (Refines the margin estimate in [[wiki/pricing-model]].)

## 5. Vertical — Trades first

- **Trades/construction = primary market:** 41,745 businesses (16.9% of WA SMEs). Miss **62%** of calls; **85%** of callers don't call back; missed call worth **$100–$1,200**. Hands-free = only viable channel for mobile tradies.
- **ServiceM8 call-flow→CRM booking engine:** ASR → extract name/phone/address/job → n8n webhook `GET /slots` → offer slots → `POST /jobs` creates work order + tech assign + SMS confirm. (JSON payload spec in raw.) Ties to [[wiki/concepts/sme-agentic-automation-architecture]].

## 6. Latency — local AU routing required

<800ms or conversation breaks (double-talk, abandonment). US servers stack to **790ms** (no buffer). **Local AU routing (Telnyx / DIDlogic, Sydney+Perth PoP) → 40ms network → 590ms total.** Infra requirement, not optional.

## 7. WA Local Capability Fund — the killer sales tool

> [!key-insight] Grant-Ready Suite: client pays $4,999 for a $9,998 build
> **LCF Digital Transformation Round:** Stream 1 up to **$25k** (50% match), Stream 2 up to **$50k**. Package a **Grant-Ready Digital Transformation Suite @ $9,998 ex-GST** → 50% match = client out-of-pocket **$4,999** (~$416/mo Y1). Removes the price objection entirely.
> **Suite:** $999 setup (prompt eng + voice clone + SIP) · $7,188 = 12mo @ $599 custom tier (2,000 min) · $1,811 CRM integration + local security audit.
> **Eligibility:** active ABN · GST-registered 12mo+ · 3yr WA operating · $500k+ turnover (1 of last 3 FY) · 1–200 FTE.
> **Blueprint:** Good AI provides 2 itemised quotes (LCF needs two), pre-drafted SmartyGrants business case (200-word challenge + 150-word project), submission + claims support.
> [NEEDS KEV: build a dedicated grants page — pairs with the queued `Grant Research and Automation Strategy` (06-08) doc.]

## 8. 12-month roadmap → 60 clients

1. **M1–3 Foundation:** Trillet partnership; Telnyx local PoP (<600ms); draft LCF grant kit.
2. **M4–6 Hyper-local beta:** 10 trade pilots in South Perth/Como/Vic Park; $149 Basic + $299 setup; in-person onboarding → reference sites.
3. **M7–9 Grant-led scale:** grant-first sales; target $500k+ turnover trades; pitch $9,998 suite (net $416/mo).
4. **M10–12 Expand:** trades reference sites → professional services + hospitality; optimise; reach 60 accounts.

## Confidence (from the doc)

PRIS exemption 10/10 · local-onboarding premium 9/10 · grant-driven adoption 8/10 · Trillet margins 9.5/10 · local SIP <600ms 9/10.
