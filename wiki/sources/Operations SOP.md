---
type: source-summary
title: "Operations SOP"
created: 2026-07-07
updated: 2026-07-07
tags: [source, operations, sop, good-ai, post-sale, delivery]
status: draft
source_file: operations-sop.md
---

# Operations SOP

Source of record: `operations-sop.md`
Last updated: 2026-06-26

> Good AI Australia's post-sale delivery process. Begins at handoff from sales and covers configuration, activation, ongoing support, and retention monitoring.

## Key facts

### Post-sale journey

| Stage | Target |
|---|---|
| Handoff from sales | <2 hours after close |
| Configuration | ~30 minutes |
| Activation | <48 hours after handoff |
| 30-day check-in | Day 30 |
| Ongoing support | P1/P2/P3 tier model |
| Monday ops review | Weekly cadence |

### KPIs / targets
- 48-hour deployment SLA
- <60 minutes: founder time + deploy time combined
- Churn: <5%
- NPS: >50

### Roles
- **Kevin (R+A):** responsible and accountable for all operations
- **Trillet (consulted):** consulted on technical incidents

### Support tiers (P1/P2/P3)
P-tier definitions not specified in source — `[NEEDS KEV]` define P1/P2/P3 severity and response SLAs.

### Open items

- `[NEEDS KEV]` — Define backup contact for "founder sick >24h" scenario (currently a gap in continuity planning)
- `[NEEDS KEV]` — Pin CRM tool; source notes "Notion DB or simple tracker" as TBD

### Contractual anchors (cross-reference gap closed 2026-07-20)

- The **30-day check-in** is not just a retention touch — under [[sources/Engagement Terms]] §3 the [[Adoption Clause]] makes decision-maker attendance at training a *completion criterion*, with the engagement deemed complete as delivered after 30 days. The ops calendar and the contract clock are the same clock.
- **Post-completion "can you just look at this"** requests bill at day rate per the same clause — the boundary this SOP's P1/P2/P3 support tiers sit inside.
- **[[Delivery on Payment]]**: admin keys and source files transfer only on final payment, which constrains the activation step above.
- The 48-hour deployment SLA is downstream of [[Trillet]]'s **99.97%** canonical uptime — see [[Voice Operating Layer]] (figure corrected 2026-07-20).

## Related

- [[Sales SOP]] — upstream (handoff source)
- [[sources/Pre-Engagement Discovery SOP]] — the qualification gate at the far upstream end of this chain
- [[sources/Engagement Terms]] — contractual frame for completion, support billing, and key transfer
- [[Adoption Clause]] — makes the 30-day check-in a completion criterion
- [[Trillet]] — consulted on technical incidents; 99.97% SLA underpins this delivery target
- [[Voice Offer]] — primary deliverable being deployed
- [[Voice Operating Layer]] — technical stack being operated
- [[Kevin Tan]] — sole operator (R+A on all ops)
- [[Marketing SOP]] — parallel track (retention marketing feeds into 30-day check-in loop)

## Domain status

[[sources/Company Build Status by Domain]] scores Operations **◐ STALE** — built ~May on the 7-tier/Kismet model, needs refresh to canon. Tier-1 in that register's extraction order alongside Marketing. Note the register also flags itself as possibly lagging: files written after 2026-06-15 may already be canon-grade, so verify per file rather than treating the whole domain as stale.

