---

title: "AP Tech AI Purchasing Agent — Validated Proposal & Pricing Guide"
date: 2026-05-12
type: proposal
client: AP-tech
status: complete
tags: [source, client, aptech]
---

Comprehensive validated proposal for AP Technologies Group (precision medical device contract manufacturer, Singapore HQ). Maps their 9 stated requirements to a Microsoft-native architecture (Azure OpenAI, Service Bus, Functions, Graph API, Power BI). Includes market-calibrated SGD pricing, week-by-week implementation plan across 4 phases, and medical manufacturing-specific risk analysis.

## Key Findings — Architecture
- All 9 requirements addressable within AP Tech's existing Microsoft ecosystem; their doc states "Graph API preferred if on Microsoft 365"
- Singapore instance: Azure Southeast Asia; GPT-4o PTU confirmed live in Singapore as of Jan 2025
- China instance: Azure China (21Vianet) — architecturally disconnected from Global; requires separate tenant with Chinese Business License via AP Technologies (Xiamen)
- MVP (Phase 1): Request Parser → Supplier Matcher → Email Drafting → Power Automate approval (zero auto-send) → Conversation Logger (.md in Azure DevOps Git)

## Key Findings — Pricing (SGD, milestone-based)
- Phase 0 (Proof of Read): SGD 0 — free trust-building exercise
- Phase 1 MVP (Weeks 1-6): SGD 32,000 — 136 hours at SGD 200-280/hr
- Phase 2 Enhanced (Weeks 7-12): SGD 39,000 — parallel processing + Chinese sourcing (1688, Alibaba.com, Baidu)
- Phase 3 Intelligent (Weeks 13-20): SGD 35,500 — negotiation engine + predictive analytics + supplier scoring
- Phase 4 Scale (Weeks 21+): SGD ~40,000 — multi-site rollout + compliance automation
- Total programme: ~SGD 146,500 (or ~SGD 73,250 after 50% EDG grant)

## Key Findings — KPIs & Risks
- Current: 30+ emails per purchase, ~2 weeks cycle time, 1-2 suppliers contacted sequentially, >60% purchasing team time on relay
- Phase 2 targets: 8-12 emails, 5-7 days, 5-10 parallel suppliers, <20% relay time
- Phase 4 targets: 3-5 emails, 2-3 days, 10-20+ suppliers, <5% relay time (flagged as aggressive for medical components)
- Medical context risks: supplier qualification (ISO 13485), specification translation ("Medical grade" on 1688 ≠ ISO compliant), Azure China setup takes 2-4 weeks
- Pilot guarantee: final 30% milestone waived if pilot doesn't demonstrably reduce time-from-request-to-first-supplier-email

## Action Items
- Phase 0 "We Read Your Document" response as trust-building entry point
- Confirm which factory (Xiamen vs Suzhou) the Mar 2-17 example PO originated from
- Initiate EDG application at Phase 1 signing (4-8 week processing, doesn't block work)

## Cross-References
- [[AP-tech]] — client profile and research
- [[good-ai]] — service delivery pricing model comparison
