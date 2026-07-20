---
type: concept
title: Three-Tier Trust Framework
created: 2026-07-06
updated: 2026-07-06
tags: [strategy, trust, positioning, compliance, sovereign, concept]
status: active
sources: ["[[sources/Good AI Market Strategy Refinement]]"]
---

# Three-Tier Trust Framework

[[Good AI]]'s voluntary trust and data-sovereignty framework for WA SME clients — the strategic response to the PRIS Act scope clarification and Perth SME risk-aversion patterns.

## Why this exists

Two market signals drove the framework:
1. **CBA Aug 2025** — re-hired 45 service staff after AI voice-bot failed publicly → Perth SMEs are "see-to-believe", risk-averse.
2. **Qantas breach Oct 2025** (5–6M records) → raised "vishing" (voice-clone fraud) anxiety in the market.

The response: frame Good AI as a **supportive admin assistant that catches missed leads** — template-based, predictable, never a human replacement. Then let clients choose their data-sovereignty level.

See [[PRIS Act Scope Correction]] for why this is voluntary (not mandatory compliance).

## The three tiers

| Tier | Target | Data location | Key feature |
|---|---|---|---|
| **Standard** | Budget-conscious trades/SMEs | Multi-region AU | Shared infra, lowest cost |
| **Premium** | Professional services, medical | AU-region only | Dedicated instance, audit trail |
| **Sovereign** | Finance, legal, government-adjacent | AU-only AWS Sydney | AU data lock, privacy indemnity |

**Sovereign** is the direct answer to vishing/data-leak fear. It is the highest-trust, highest-price tier.

## Positioning frame

> "Supportive admin assistant that catches missed leads" — never a human replacement.

Specific objection responses:
- **"AI is replacing my staff"** → "It handles the phone when you can't — you still run the jobs."
- **"My data / client data isn't safe"** → "Sovereign tier: AU-only AWS Sydney, we never process outside Australian jurisdiction."
- **"What if it gets it wrong?"** → "It takes a message and routes — a human confirms every booking."

## Connection to pricing

The Sovereign tier justifies a price premium over Standard/Premium. Specific pricing is [NEEDS KEV: launch pricing] per PRICING-CANON.

## Connections

- [[PRIS Act Scope Correction]] — confirms voluntary adoption (PRIS exempts private SMEs)
- [[Voice Offer]] — the product the framework wraps
- [[Good AI Market Strategy Refinement]] — source document (confidence: PRIS exemption 10/10)
- [[WA Local Capability Fund]] — grant pathway that pairs with Premium/Sovereign tier sales

## Infrastructure evidence

[[sources/Voice Agent Architecture Deep Dive]] supplies the compliance and residency substrate the tiers are sold against: [[Trillet]] active-active APAC/NA/EMEA, HMAC-signed webhooks, self-hosted GKE, and a documented degradation hierarchy (full AI → human queue via CTI → IVR/PBX failover → voicemail).

