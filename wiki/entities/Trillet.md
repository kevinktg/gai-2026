---
type: entity
entity_type: vendor
title: "Trillet"
created: 2026-07-06
updated: 2026-07-07
tags: [voice, trillet, vendor, entity, infrastructure]
status: active
aliases: ["Trillet voice backend"]
sources: ["[[sources/Voice Agent Architecture Deep Dive]]", "[[sources/Good AI SEA Business Plan Redraft]]"]
---

# Trillet

Voice infrastructure backend for [[Good AI]]'s voice agent offer. GKE-native platform operated by **Zerodue AI Pty Ltd** (Melbourne). Chosen over Vapi after cost analysis. Underlying tech: not a wrapper over public APIs — self-hosted STT/TTS/telephony on Google Kubernetes Engine.

> [!contradiction] Company name discrepancy
> This page records the operator as **Zerodue AI Pty Ltd** (sourced from Voice Agent Architecture Deep Dive, 2026-06-08). [[sources/Good AI SEA Business Plan Redraft]] (2026-05-25) refers to **Trillet AI Pty Ltd**. `[NEEDS KEV]` — Confirm current legal entity name with Trillet directly before use in contracts or compliance documents.

> [!contradiction] A 2026-07-17 client-proposal draft bypasses Trillet entirely
> [[sources/Lean Proposal Logic (Ideate 63-73)]] proposes a **Retell AI + Deepgram Nova 2 + Twilio** stack (the "[[Tier 1 Hybrid Packaged Solution]]") instead of Trillet, for a specific client pitch — the same Retell/Deepgram/Twilio fork that was explicitly evaluated and removed from canon in the 2026-07-06 lint fix (E3). `[NEEDS KEV]` — confirm Trillet remains the sole quoted backend, or that this exception is deliberate and scoped.

## Why Trillet over Vapi

Vapi true cost was $0.30–0.33/min (too high for good margins). Trillet:

| Plan | Cost |
|---|---|
| Studio | $99/month |
| Agency | $299/month |
| Overage | $0.12/min |
| Extra phone number | $5/month per number |

## Compliance certifications

Confirmed in [[sources/Good AI SEA Business Plan Redraft]] (2026-05-25):

- SOC 2 Type II
- ISO 27001
- HIPAA
- GDPR
- TCPA
- AU data residency

## Pricing implications

At $0.12/min overage and Trillet Agency ($299/mo):
- **Voice Basic** ($149/mo, 800 min) → **46.3% gross margin**
- **Voice Pro** ($499/mo, 2,000 min) → **67.9% gross margin**

Full unit economics in [[Financials 2026]].

## Technical architecture (GKE stack)

```
SIP/PSTN → Trillet (GKE-native)
  ├── STT: Deepgram / Whisper
  ├── Event Broker: Go/Rust
  ├── Reasoning: Gemini in Vertex AI (zero-temperature)
  └── TTS: Cartesia / ElevenLabs
```

- **Dynamic conversation framework** — no visual flowchart parsing; avoids 300–500ms latency penalty
- **Crews multi-agent** — mid-call hand-off between sub-agents (e.g. receptionist → reservation specialist) without re-greeting the caller
- **Auto context ingestion** — train a new agent in <5 min via site + reviews scrape
- **HMAC-signed webhooks** — secure push to CRM/calendar
- **Latency:** <1.5s end-to-end response target
- **Active-active:** APAC / NA / EMEA regions

## SLA

**99.97% uptime** — canonical, confirmed by [[sources/Good AI SEA Business Plan Redraft]] (2026-05-25). Use 99.97% for all client-facing communications and internal modelling.

> [!note] SLA resolved
> Earlier source (2026-06-08 teardown) cited 99.99% (financially backed). SEA Business Plan (2026-05-25) confirms 99.97% as the published SLA. 99.97% is canonical.

Effective uptime comparison:
| Approach | Uptime | Downtime/month |
|---|---|---|
| 5-component wrapper (99.5% each) | ~97.5% | ~18 hrs |
| **Trillet native** | **99.97%** | ~13 min |

## Australian failure modes

Critical caveats for Perth/WA deployments — set expectations upfront:

1. **Phonetic WER drift** — suburb names (Joondalup, Innaloo) and non-rhotic AU accents raise word-error-rate; can misroute intent. **Mitigation:** tune knowledge base for local place names before go-live.
2. **Language-classifier drift** — code-switching mid-sentence (English + another language) degrades classification accuracy.
3. **Outbound callback sync failures** — SIP handshake race conditions under concurrent load (flagged in practitioner audits).

## Competitive TCO (10,000 min/mo)

| Platform | Monthly TCO |
|---|---|
| **Trillet Agency** | **$1,499** |
| Synthflow Agency | $2,600 |
| VoiceAIWrapper Growth | $1,799 |
| ChatDash Agency | $1,750 |
| Stammer AI Agency | $1,897 |

Trillet advantage: GKE self-hosted eliminates upstream markup on STT/TTS/telephony.

## Connections

- [[Voice Offer]] — the product line Trillet powers
- [[Voice Operating Layer]] — full architecture blueprint (concept page)
- [[Financials 2026]] — voice margin calculations
- [[Launch Direction]] — confirmed in offer stack
- [[sources/Voice Agent Architecture Deep Dive]] — source research (2026-06-08)
- [[sources/Good AI SEA Business Plan Redraft]] — pricing, compliance, SLA canon (2026-05-25)
