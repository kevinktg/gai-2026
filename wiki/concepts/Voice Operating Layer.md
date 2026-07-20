---
type: concept
title: Voice Operating Layer
created: 2026-07-06
updated: 2026-07-06
tags: [voice, architecture, trillet, gke, infrastructure, concept]
status: active
sources: ["[[sources/Voice Agent Architecture Deep Dive]]"]
---

# Voice Operating Layer

The technical architecture that powers [[Good AI]]'s managed voice agent product. Built on [[Trillet]]'s GKE-native platform, not a wrapper over public APIs.

## Stack (call flow)

```
SIP/PSTN → Trillet (GKE)
  ├── STT: Deepgram / Whisper
  ├── Event Broker: Go/Rust
  ├── Reasoning: Gemini in Vertex AI (zero-temperature)
  └── TTS: Cartesia / ElevenLabs
```

**ElevenLabs role:** TTS layer only — NOT a replacement for Trillet orchestration. ElevenLabs = voice/speech synthesis inside the Trillet-style stack.

## Key capabilities

- **Dynamic conversation framework** — no visual flowchart parsing → avoids 300–500ms latency penalty
- **Crews multi-agent** — receptionist→reservation specialist hand-off mid-call, no re-greeting
- **Structured objection handling** — 5 classes: Price / Timing / Trust / Competition / Authority
- **Auto context ingestion** — deploy a trained agent in <5 min by scraping site + reviews
- **HMAC-signed webhooks** for secure CRM/calendar push

## Uptime architecture

| Approach | Effective uptime | Downtime/month |
|---|---|---|
| 5-component wrapper (99.5% each) | ~97.5% | ~18 hrs |
| **Trillet native (consolidated)** | **99.97%** (canonical) | **~13 min** |

> [!note] SLA corrected 2026-07-20 — lint check 3
> This table read **99.99% / ~53 min** until 2026-07-20. Canonical is **99.97%**, confirmed on [[Trillet]] via [[sources/Good AI SEA Business Plan Redraft]] (2026-05-25) and required for all client-facing communications and internal modelling.
>
> The prior contradiction callout here was itself broken — it printed "website: 99.97%. This doc: 99.97%" (the same number twice) while the table above still said 99.99%, so the discrepancy it was flagging had become invisible. Half-corrected in a previous pass and never finished.
>
> **Both original figures were wrong, and inconsistent with each other.** 99.99% is ~4.3 min/month downtime, not ~53 min; ~53 min/month is ~99.88%. Recomputed against canonical: 0.03% × 43,200 min/month = **~13 min**. Source pairing did not survive arithmetic.

## Resiliency / degradation hierarchy

1. Full AI voice agent
2. AI-intake-to-human-queue via CTI
3. IVR/PBX failover (e.g. ViciDial)
4. Voicemail

Active-active across APAC / NA / EMEA.

## Australian failure modes

Critical for client expectation-setting in Perth deployments:

- **Phonetic WER drift on AU suburb names** — e.g. *Joondalup, Innaloo*. Non-rhotic AU accents raise word-error-rate; can misroute intent. **Mitigation:** tune knowledge base for local place names; set client expectations upfront.
- **Language-classifier drift** on code-switching mid-sentence (English + another language in same call).
- **Outbound callback sync failures** under concurrent load — SIP handshake race conditions flagged in practitioner audits.

## Cost positioning vs competitors (10,000 min/mo)

| Platform | Monthly TCO |
|---|---|
| **Trillet Agency** | **$1,499** |
| Synthflow Agency | $2,600 |
| VoiceAIWrapper Growth | $1,799 |
| ChatDash Agency | $1,750 |
| Stammer AI Agency | $1,897 |

Trillet's advantage: GKE self-hosted → no upstream markup on STT/TTS/telephony.

## How Good AI uses this

- Cost-defensibility backbone for the white-label resale model
- $1,499 all-in vs $1,750–$2,600 for wrapper competitors
- Lead every client onboarding with the AU-accent caveat + place-name tuning

## Connections

- [[Trillet]] — the vendor/platform
- [[Voice Offer]] — the product powered by this layer
- [[SME Agentic Automation Architecture]] — the broader automation delivery layer (voice = intake)
- [[sources/Voice Agent Architecture Deep Dive]] — source research

## Operational counterpart

[[sources/Operations SOP]] is where this stack meets delivery: 48-hour deployment SLA, <60 minutes combined founder + deploy time, P1/P2/P3 support tiers, [[Trillet]] consulted on technical incidents. The degradation hierarchy described here (full AI → human queue via CTI → IVR/PBX failover → voicemail) is what the SOP's incident response assumes.

