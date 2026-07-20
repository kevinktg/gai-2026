---
type: meta
title: Index
status: active
created: 2026-07-05
updated: 2026-07-20
tags: [meta, index, catalog]
---

# Index

Master catalog. Updated on every ingest. **211 markdown pages under `wiki\`** (filesystem count, 2026-07-20 batch 2).

> [!stale] Do not hand-increment this number
> The header previously read "100 pages total" while ~200 existed on disk — counts had been incremented per batch and drifted for weeks. It then read 203, which was correct at the time and wrong four hours later, because deleting the mistakenly-created `wiki\.raw\sources\` tree removed 10 files.
>
> **A hand-maintained count is a claim that decays silently.** Take it from the filesystem when you need it: `(Get-ChildItem wiki -Recurse -Filter *.md -File).Count`. Treat any number written here as a timestamp, not a fact.

---

## Company (canon)

- [[Good AI]] — company root entity (founder: [[Kevin Tan]])
- [[Company Canon 2026-06]] — keystone positioning doc (June 2026)
- [[Company One Pager]] — client-facing one-pager (publication gate open)
- [[Company Build Status]] — domain status register (Finance ✅ / Ops+Marketing stale)
- [[Company Build Status by Domain]] — detailed domain matrix with per-domain readiness

---

## Offers & Monetization

- [[Voice Offer]] — managed voice agents (Trillet backend, $149–$499/mo)
- [[Build Offers]] — productised builds ($1.5K–$8.5K, ~75%/~85% GM)
- [[Grant-Ready Suite]] — WA grant bundle ($9,998 → $4,999 after match)
- [[Fractional AI Architect]] — retained advisory model (~85% GM)
- [[Financials 2026]] — authoritative pricing, margins, projections
- [[Launch Financial Statements]] — Y1/Y2/Y3 scenarios (⚠ Kismet projections need re-basing)

**Monetization tracker** (backfilled 2026-07-19 — live view: meta/monetization.base):
- [[Voice Managed Tiers]] researched/high · [[Build Offers]] researched/medium · [[Grant-Ready Suite]] researched/medium · [[Fractional AI Architect]] raw/high · [[B2B Referral Hub]] researched/medium · [[Diagnostic Discovery]] raw/medium · [[Lead Engine]] raw/low · [[Tier 1 Hybrid Packaged Solution]] raw/low (contradicts Trillet canon, R-K6)

---

## Launch

- [[Launch Phases July 2026]] — P0–P5 execution framework
- [[Launch Direction]] — step-by-step to first cash
- [[Lead Engine]] — demand generation architecture (replaces Kismet channel)

---

## Brand & Design

- [[Brand System]] — distilled brand rules (⚠ palette conflict needs resolution)
- [[goodai-design-system]] — full brand bible (canon: navy/gold/red/paper, Fraunces/DM Sans)
- [[goodai-brand-system]] — brutalist v2 HTML doc summary
- [[prd-goodai-voice-site-polish]] — goodai.au polish PRD (GAV-001 to GAV-007)

---

## Entities

- [[Good AI]] — the company
- [[Kevin Tan]] — founder
- [[goodai.au]] — primary web presence (P2 gate)
- [[Trillet]] — voice infrastructure vendor (SOC2II + ISO27001 + HIPAA + GDPR + TCPA; 99.97% SLA)
- [[Shopify]] — launch storefront (P1 gate — NOT YET LIVE)
- [[Upwork]] — P5 inbound lever
- [[Retell AI]] — proposed voice-agent vendor (2026-07-17 draft, contradicts confirmed Trillet stack) `[NEEDS KEV]`
- [[Deepgram]] — STT vendor; Trillet sub-component (canonical) and proposed standalone alternative (draft) `[NEEDS KEV]`
- [[Twilio]] — telephony; underlies delivered Kismet voice build and the proposed Tier 1 Hybrid stack
- [[Dify]] — low-code LLMOps / agentic-backend platform (evaluated option, not committed vendor)
- [[Langflow]] — visual LangChain / RAG-prototyping canvas (evaluated option)
- [[Simplescraper]] — Chrome web-scraping / data-ingestion tool (evaluated option)

---

## Methodology & IP

- [[Discovery Framework]] — 5-day, 4-phase SME automation diagnostic
- [[AIANT Framework]] — Kev's LLM honesty evaluation IP (AI-Anthropology)
- [[Local-First Protocol]] — solo-founder MCP infrastructure doctrine

---

## Concepts

- [[Voice Offer]]
- [[Build Offers]]
- [[Grant-Ready Suite]]
- [[Fractional AI Architect]]
- [[Brand System]]
- [[Launch Phases July 2026]]
- [[Lead Engine]]
- [[Kismet]] — [[Kismet Finance Group]] client engagement (built + ran full system 3mo; ended via teardown; $10k unpaid, amicable-stalled)
- [[WA Local Capability Fund]] — WA grant program ($10K CVSP)
- [[concepts/perth-sme-ai-market-sizing]] — TAM/SAM/SOM; unit economics (LTV:CAC 12–20×)
- [[concepts/hire-vs-automate-economics]] — Perth hire cost vs Good AI automation ROI by sector
- [[B2B Referral Hub]] — Kismet-originated strategic channel model; upstream supplier of application-ready clients
- [[Application-Ready Client]] — unit of value in the B2B Referral Hub model
- [[Diagnostic Discovery]] — Traffic Light Report + G.U.A.R.D.I.A.N.S. memory; portable offer candidate
- [[ISO 42001]] — Kev's AI Management Systems certification (international standard)
- [[Lean Proposal Logic]] — proposal-drafting methodology/IP (Direct Acknowledgment → Correction → Lean Path → Transparency; Utility Filter → KIS Clause → Honesty Statement)
- [[Tier 1 Hybrid Packaged Solution]] — raw monetization idea; Retell AI + Deepgram + Twilio voice stack, $2,750 + $495/mo — contradicts confirmed Trillet stack `[NEEDS KEV]`

**Batch-2 concepts (2026-07-20):** [[Cash-Bridge Playbook]] · [[Automations Over AI]] · [[90-Day Enterprise Migration Path]] · [[Metacognitive Friction]] · [[Stale Audit Reconciliation]] · [[Six-Layer Website Discovery Framework]] · [[Layered Stack Architecture]] · [[Platform Mismatch]]

---

## SOPs

- [[sources/Marketing SOP]] — 8-week campaign cycle; 25 discovery calls/cycle, CPL <$50
- [[sources/Sales SOP]] — lead→close motion; <7d build, <14d retainer
- [[sources/Pre-Engagement Discovery SOP]] — pre-sales qualification (stub — .docx binary [NEEDS KEV R10])
- [[sources/Operations SOP]] — post-sale delivery; 48h deploy SLA, <5% churn, NPS >50

---

## Sources (ingested)

**2026-07-20 batch 2 (5 previously-missed readable in-scope sources — the "exhausted at 13" verdict was incomplete):**

- [[sources/ASAP Money Playbook Jun2026]] — 30-day cash-generation tactics; **CONTRADICTS [[Company Canon 2026-06]]** (door-knock/walk-in GTM, voice-as-flagship, $1.5K/$3.5K/$5K tiers the canon stripped). Retained as tactics-only. New concept [[Cash-Bridge Playbook]] (the fence rule)
- [[sources/Client Onboarding AI Roadmap]] — post-sale 90-day enterprise migration onboarding. New concepts [[Automations Over AI]], [[90-Day Enterprise Migration Path]], [[Metacognitive Friction]]
- [[sources/Client-Facing Assets]] — one-pager + services sheet + stale-audit bundle; the marketing surface of canon. New concept [[Stale Audit Reconciliation]]
- [[sources/Website Discovery Questionnaire Framework]] — six-layer web-build client-intake instrument; web-build sibling of [[Business Process Discovery Framework]]. New concept [[Six-Layer Website Discovery Framework]]
- [[sources/AI Workflow Platform Analysis]] — Simplescraper/n8n/Langflow/Dify layered-stack research; **independently validates [[SME Agentic Automation Architecture]]**. New entities [[Dify]], [[Langflow]], [[Simplescraper]]; new concepts [[Layered Stack Architecture]], [[Platform Mismatch]]

**2026-07-20 re-ingest (9 sources — the 2026-07-19 "gated" batch, re-done after the gate was found invalid):**

*Domain self-audit:*
- [[sources/Company Build Status by Domain]] — which domains are canon vs stale (2026-06-15). **Operations ◐ stale · Marketing ◐ stale · Sales ◔ no playbook** — all three killed by the same dead channel. Records the **~19-plugin financial-services arsenal** as a deferred asset with no monetization page. Confirms [[Design System Gap]] as a registered deficiency
- [[sources/Company Build Status]] — the *separate* shorter register. **Not a duplicate** (two distinct raw files); its title/H1 are just mislabelled

*Methodology provenance:*
- [[sources/Kismet Feasibility Report Apr2026]] — where [[AI Readiness Audit]] was actually designed. Four-dimension readiness framework, $5K-$10K assessment tier, cost-of-failure framing — all specified as "Option B" for a channel that then died. **The method outlived the partner.** Also carries the risk register whose High-severity implementation-dependency mitigation was never executed, which is why [[sources/Engagement Terms]] exists

*Market + finance canon re-ingested — both carry the same structural defect:*
- [[sources/Good AI Market Analysis Apr2026]] — 64% AU SMB adoption vs 5% genuinely AI-enabled vs 95% zero-ROI; **the 59% using AI and getting nothing are the addressable market**. Full Perth competitor table (10 named), 4 personas, Canva-as-component analysis. §7 revenue waterfall is **void — built on the dead Kismet channel**
- [[sources/Launch Financial Statements]] — Y1 Conservative $108.8K / Likely $271.8K / Optimistic $511K; GM by line (Voice Basic 46.3% ← sits on the Trillet $0.12/min floor); startup cost revised to $2.6-4.6K. **All projections include Kismet contribution and must be re-based direct-only.** LTV:CAC 6-10× here vs 12-20× in the investor pitch — unresolved

*Market evidence + methodology IP re-ingested from `03\.raw\`:*
- [[sources/Australia AI Talent Gap Research]] — the macro evidence base: 95% zero-ROI on genAI (MIT NANDA), >1M tech-worker shortfall by 2030, "Business Analyst translator" as the scarce role. **The report's own fix is the enterprise playbook SMEs can't run — which is the wedge.** Secondary-attribution flag on the stats
- [[sources/Business Process Discovery Framework]] — v1.0 May 2026 methodology IP; 5-day four-phase engagement → Process Audit Report; core rule "recommend what's right, not what bills"
- [[sources/Solo Founder Architecture]] — local-first MCP doctrine, CapEx-vs-OpEx inversion, NSA Nov-2024 threat model / "Fragile Bridge"; internal only

*Delivery + pricing canon re-ingested from `03\.raw\` (the canonical inbox):*
- [[sources/Voice Agent Architecture Deep Dive]] — [[Trillet]]/Zerodue teardown; GKE-native stack, Crews multi-agent, $0.12/min, competitive TCO table. **Traces the origin of the wrong 99.99% SLA figure** — the doc itself said to anchor to Trillet's published 99.97%, and that instruction went unfollowed for six weeks
- [[sources/SME Automation Strategy Research Plan]] — the actual delivery blueprint behind the voice front door; Next.js→n8n→Gemini→MCP→GWS CLI→Supabase, the "Fragile Bridge" security audit (3 failure modes), Invisible Prompt Framework, WA 2026 unit economics
- [[sources/Pricing Canon Service List]] — the anti-fabrication pricing law: every customer-facing slot stays `[NEEDS KEV]` until finalised, no stale figure carried forward

*In-scope client-facing deliverables (`deliverables\`, `skills\`) — all four complete:*
- [[sources/Demo Audit Allied Health]] — worked demonstration of [[AI Readiness Audit]] on a composite Perth allied-health practice; 5 silos, [[Five Questions Rule]], priced [[Three-Phase AI Roadmap]] ($2.6-3.9K Phase 1), memo + lean proposal. Secondary attributions flagged for primary-source retrieval before it ships
- [[sources/Engagement Terms]] — 6 clauses; [[40-40-20 Payment Structure]], [[Delivery on Payment]], [[Adoption Clause]], [[Scope Discipline]], [[Kill Fee and Pause]]
- [[sources/NotebookLM Workshop One-Pager]] — [[AI Knowledge-Ops Day]], $2,400 + GST wedge, fee credited against [[AI Readiness Audit]]
- [[sources/SMB AI Opportunity Audit Skill]] — executable audit pipeline v1.0.0; gap audit → [[Three-Phase AI Roadmap]] → decision package, with declared failure mode and circuit-breaker

> [!stale] Off-domain — do not maintain as 03 canon
> The five `Good'Ai\` article source pages ([[sources/The MBTI Test]], [[sources/The Pique Test]], [[sources/The Transparency Logic]], [[sources/The Technique Honesty Test]], [[sources/The Fabrication Curve]]) are **Model Handbook 2026 / AI-Anthropology material belonging in `02\08-Model-Handbook-2026`** (Kev, 2026-07-20). That vault already holds `04-MBTI-TEST`, `03-PIQUE-TEST`, `02-FAB-R-TEST`. Flagged `OFF-DOMAIN` in `.raw\.manifest.json`. `[NEEDS KEV: migrate or delete from 03?]`

_Pages updated:_ [[AI Readiness Audit]] · [[Lean Proposal Logic]] · [[Discovery Framework]] (reciprocal-backlink debt — each named a source in plain text without linking it)

> [!contradiction] Open flag from this batch
> [[sources/NotebookLM Workshop One-Pager]] sells [[NotebookLM]] as a knowledge system while [[NotebookLM Trust Decision]] demotes it to untrusted synthesis. Both current. `[NEEDS KEV]` — see [[NEEDS-KEV Register]].

**2026-07-17 ingest (Lean Proposal Logic — client-proposal drafts, contradicts confirmed voice stack):**
- [[sources/Lean Proposal Logic (Ideate 63-73)]] — two near-duplicate raw files (`ideate-63 (2).txt`, `ideate-73.txt`); proposal-drafting methodology + a "Tier 1 Hybrid Packaged Solution" (Retell AI + Deepgram Nova 2 + Twilio, $2,750 + $495/mo) pitched against a $15K+ enterprise build; also a "Kismet B2B Super-Aggregator Transformation" pitch of unconfirmed relationship to the (dead) [[Kismet Finance Group]] engagement

_Concepts created:_ [[Lean Proposal Logic]] · [[Tier 1 Hybrid Packaged Solution]]
_Entities created:_ [[Retell AI]] · [[Deepgram]] · [[Twilio]]
_Pages updated:_ [[Trillet]] · [[Voice Offer]] · [[Airtable]] · [[n8n]] · [[Kismet]] · [[Kismet Finance Group]] — contradiction callouts added (stack conflict + Airtable reintroduction + ambiguous Kismet relationship)

---

**T-007 batch (2026-07-07, Runs 20–25 — Kismet lineage + SOP set + SEA business plan):**
- [[sources/Kismet AI Strategy Lineage]] — 7 Kismet docs Mar–May 2026; B2B Referral Hub, Diagnostic Discovery, COMP-101 compliance
- [[sources/Marketing SOP]] — 8-week campaign; brand promise "Knock off early"; emergency lever
- [[sources/Sales SOP]] — lead→close; Kismet firewall; 20% discount = testimonial rights
- [[sources/Pre-Engagement Discovery SOP]] — seed stub (.docx binary); pairs with Discovery Framework
- [[sources/Good AI SEA Business Plan Redraft]] — canonical pricing/compliance/SLA; 7 tiers; ISO 42001; Trillet entity name discrepancy
- [[sources/Operations SOP]] — post-sale journey; P1/P2/P3 support; Kevin R+A; Trillet consulted

_Concepts created in this batch:_
- [[B2B Referral Hub]] — strategic model; Kismet-originated, reusable
- [[Application-Ready Client]] — unit of value; referral network output
- [[Diagnostic Discovery]] — Traffic Light Report + G.U.A.R.D.I.A.N.S. memory
- [[ISO 42001]] — Kev's AI Management Systems certification

_Pages updated in this batch:_
- [[Trillet]] — compliance certs, $5/mo/number, SLA resolved 99.97%, company name [NEEDS KEV]
- [[Kismet]] — added Kismet AI Strategy Lineage reference

---

**T-006 batch (2026-07-07, Run 19 — investor pitch + market analysis):**
- [[sources/Good AI Market Analysis Apr2026]] — AU AI adoption data, Canva AI disruption, hire-vs-automate economics, Perth competitor table, buyer personas, grant strategy
- [[sources/Good AI Investor Pitch Apr2026]] — TAM/SAM/SOM, unit economics, 3-scenario projections, social impact thesis, use-of-funds
- [[sources/Good AI Competitive Analysis Apr2026]] — stub (original .docx; competitor table captured in market analysis)

_Concepts created in this batch:_
- [[concepts/perth-sme-ai-market-sizing]] — TAM $2.0–6.0B/SAM $144–396M/SOM $132K–240K Y1; unit economics
- [[concepts/hire-vs-automate-economics]] — Perth hire $110–150K/yr vs Good AI $3–7K/yr; ROI by sector

---

**T-005 batch (2026-07-06, Run 18 — misplacement fix + concept creation):**
- [[sources/Voice Agent Architecture Deep Dive]] — Trillet GKE teardown, AU failure modes, TCO
- [[sources/Good AI Market Strategy Refinement]] — PRIS correction, Three-Tier Trust, pricing canon
- [[sources/SME Automation Strategy Research Plan]] — full automation delivery architecture + security
- [[sources/Pricing Canon Service List]] — anti-fabrication law, $149 = 800 min confirmed

_Concepts created in this batch:_
- [[concepts/Voice Operating Layer]] — GKE call-flow diagram, uptime table, AU failure modes
- [[concepts/Three-Tier Trust Framework]] — Standard/Premium/Sovereign tiers, positioning scripts
- [[concepts/PRIS Act Scope Correction]] — WA exemption (10/10 confidence), market context
- [[concepts/SME Agentic Automation Architecture]] — Next.js→n8n→Gemini→MCP→Supabase, security audit

_Entity updated:_
- [[Trillet]] — added GKE architecture, SLA discrepancy note, AU failure modes, Crews multi-agent, TCO table

---

**T-003 batch (2026-07-06):**
- [[goodai-design-system]] — brand bible
- [[goodai-brand-system]] — brutalist v2 HTML summary
- [[prd-goodai-voice-site-polish]] — site polish PRD
- [[Company Canon 2026-06]] — positioning + pricing canon
- [[Company One Pager]] — client-facing summary
- [[Launch Direction]] — execution plan
- [[Financials 2026]] — financial map
- [[Company Build Status]] — domain status register

**T-004 batch (2026-07-06):**
- [[Solo Founder Architecture]] — local-first MCP doctrine + NSA threat model
- [[WA SME Research]] — WA market thesis (partial — docx binary unread)
- [[AIANT Framework (Source)]] — LLM honesty evaluation IP _(renamed from `AIANT Framework.md` — 2026-07-06 cleanup)_
- [[Business Process Discovery Framework]] — discovery methodology IP

**Cleanup batch (2026-07-06):**
- [[Australia AI Talent Gap Research]] — AU market evidence (fixes dead link)
- [[Business Plan 2026-27 v2]] — v2 business plan (supersedes May 2026, Kismet removed)
- [[Launch Financial Statements]] — Y1/Y2/Y3 financial scenarios
- [[Company Build Status by Domain]] — detailed domain readiness matrix
- [[Kismet Feasibility Report Apr2026]] — channel feasibility analysis (April 2026)

---

## Decisions

_(backfilled 2026-07-19 from ingested sources — see meta/decisions.base for the live view)_

- [[Trillet Voice Stack Decision]] — Trillet sole voice backend — **disputed** (R-K6 reopened 2026-07-17)
- [[Pricing Canon Decision]] — $149 = 800 min; 7 tiers $149–$499/mo; anti-fabrication pricing law — locked
- [[PRIS Act Scope Decision]] — WA exemption, 10/10 confidence — locked
- [[Kismet Channel Removal Decision]] — Kismet out of launch plan, [[Lead Engine]] replaces — locked (R-K7 revival flag)
- [[Testimonial Discount Decision]] — 20% discount only for testimonial rights — locked
- [[Brand Canon Decision]] — navy/gold/red/paper, Fraunces/DM Sans — locked (palette conflict open)
- [[Airtable Supersession Decision]] — Airtable → Notion — **disputed** (R-K8 reopened 2026-07-17)
- [[NotebookLM Trust Decision]] — NotebookLM demoted to untrusted-synthesis; receipts live on disk — locked 2026-07-19

---

## Questions

- [[NEEDS-KEV Register]] — **single answer surface for all open flags** (R-K1…R-K8 + data gaps). Kev answers inline; next session processes per the AGENTS.md flag lifecycle rule.

---

## Intel (lab / exploratory — NOT canon)

- [[adhd-ai-market-opportunity]] — ADHD/neurodivergent AI tooling market opportunity (`intel/lab/`, quarantine). New vertical off Good AI focus; NEEDS-KEV = pursue? which wedge? default PARK.

---

## Tasks (gitask)

- [[gitask]]: Gitask Manual & System Guide
- [[T-001]]: Verify Voice Site Polish UI Features (status: **blocked**, branch: `main`)
- [[T-002]]: goodai.au Voice Site Polish - GAV-001 to GAV-007 (status: **in_progress**, branch: `main`)
- [[T-003]]: Wiki Ingest - Workspace Root Backlog (status: **done**, branch: `main`)
- [[T-004]]: Wiki Ingest - Drive Batch 2026-06-08 Queue (status: **done (partial)**, branch: `main`)
- [[T-005]]: ISO 42001 Glossary Consolidation (status: **todo**, priority: high — Kev-named plan gate)
- [[T-006]]: Blog Findings Verification Comb (status: **in_progress**, priority: critical — publish gate post-NotebookLM find; article 1 CLEARED)

---

## Infrastructure

- [[gitask]] — task management system
- `meta/lint-report-2026-07-07.md` — latest lint report (Run 17 — 3 stale claims fixed)
- `meta/lint-report-2026-07-06.md` — previous lint report (Run 16)
- `meta/dashboard.md` — Dataview dashboard
