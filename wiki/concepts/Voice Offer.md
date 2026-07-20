---
type: concept
title: "Voice Offer"
created: 2026-07-06
updated: 2026-07-06
tags: [voice, offer, product, concept, revenue]
status: active
---

# Voice Offer

[[Good AI]]'s managed voice agent product. Built on [[Trillet]] backend. Monthly subscription.

> [!contradiction] Competing pricing/stack in a 2026-07-17 proposal draft
> [[sources/Lean Proposal Logic (Ideate 63-73)]] proposes a differently-priced offer — the "[[Tier 1 Hybrid Packaged Solution]]" ($2,750 setup + $495/mo fixed, on Retell AI + Deepgram + Twilio, no Trillet) — for one client pitch. This doesn't match the $149–$499/mo Trillet-based tiers below. `[NEEDS KEV]` — confirm whether Voice Offer pricing is being quoted consistently.

## Tiers

| Tier | Price/mo | Minutes | Gross Margin |
|---|---|---|---|
| Basic | $149 | 800 min | 46.3% |
| Mid | $299 | [NEEDS KEV — TBC] | — |
| Pro | $499 | 2,000 min | 67.9% |

Overage: $0.12/min (Trillet rate, passed through at margin).

## What clients get

- Australian-accent-tuned voice agent
- Demo line: **08 7741 4191** ("Darling Good")
- Post-go-live watch/tune/maintain (optional)

## Positioning

Sell the **output** (a working voice agent) not the integration. Fixed monthly price, no lock-in.

## Grant-Ready bundle

[[Grant-Ready Suite]] packages voice + automation + setup for grant-eligible WA businesses.

## Unit economics

- Payback: 1.7–2.4 months
- Churn target: <5%/month
- LTV: $15–25K

## Connections

- [[Trillet]] — infrastructure
- [[Financials 2026]] — full margin table
- [[Build Offers]] — the complementary build-side offer
- [[Grant-Ready Suite]] — grant-eligible bundle
- [[Launch Direction]] — included in launchable-now offer stack

## Technical basis

[[sources/Voice Agent Architecture Deep Dive]] is the teardown underpinning this offer: [[Trillet]] as a GKE-native platform (not an API wrapper), flat \.12/min, sub-1.5s latency, Crews multi-agent hand-off, and active-active APAC/NA/EMEA with a structured degradation hierarchy. It also supplies the honest local caveat — AU suburb-name word-error-rate drift (*Joondalup*, *Innaloo*) requiring knowledge-base tuning before any Perth go-live.

