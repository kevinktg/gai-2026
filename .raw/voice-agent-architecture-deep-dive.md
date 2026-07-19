---
title: Voice Agent Architecture Deep Dive (Trillet.ai)
type: source-summary
tags: [source, voice, trillet, architecture, competitive, compliance, elevenlabs]
sources: ["[[sources/[voice-agent-architecture-deep-dive-docx]]]]", "[[entities/trillet-ai]]", "[[concepts/voice-operating-layer]]", "[[sources/goodai-voice]]]"]
last_updated: 2026-06-08
---

# Voice Agent Architecture Deep Dive (Trillet.ai)

**Raw:** `Voice Agent Architecture Deep Dive.docx` (2026-06-06, newest of the Drive batch) · ingested 2026-06-08.
**What it is:** a technical + regulatory + competitive teardown of **Trillet.ai** (legal entity **Zerodue AI Pty Ltd**, Cremorne/Melbourne VIC, founded 2024). Confidence-scored research doc (operational confidence 0.94, evidence reliability 0.92).

## Why it matters now

Directly relevant to the **ElevenLabs voice work Kev is wiring** (2026-06-08). The doc's reference architecture shows the TTS layer as **Cartesia / ElevenLabs** — confirming ElevenLabs is the **voice/TTS layer inside the Trillet-style stack**, not a replacement for the orchestration/compliance platform. This matches [[wiki/entities/trillet-ai]] which already lists "voice (ElevenLabs)" as part of Trillet's absorbed stack. **Resolved:** the earlier "does ElevenLabs replace Trillet?" question — no; ElevenLabs = TTS layer.

## Key technical claims

- **Native, integrated platform on Google Kubernetes Engine (GKE)** — not a wrapper over public APIs. Reasoning engine: **Gemini in Vertex AI** (zero-temperature). Event broker in Go/Rust. STT via Deepgram/Whisper; TTS via Cartesia/ElevenLabs.
- **Uptime math (the defensibility argument):** a 5-component wrapper at 99.5% each compounds to ~97.5% effective uptime (~18 hrs downtime/month). Trillet consolidates the middle layers → contractually-backed **99.99%** SLA. ⚠️ Note discrepancy: [[wiki/entities/trillet-ai]] cites **99.97%** from Trillet's site; this doc says **99.99% financially backed**. [NEEDS KEV: which figure to use in comms — anchor to Trillet's own published SLA, not the research doc.]
- **Flat $0.12/min** across tiers (self-hosted GKE → no upstream markup). Sub-1.5s response latency under peak load.
- **Dynamic conversation framework** (no visual flowchart parsing → avoids 300–500ms latency). Features: **Crews multi-agent** (receptionist→reservation hand-off mid-call), 5 structured objection classes (Price/Timing/Trust/Competition/Authority), auto context ingestion (deploy a trained agent in <5 min by scraping site + reviews).
- **Resiliency:** active-active APAC/NA/EMEA; structured degradation hierarchy (full AI → AI-intake-to-human-queue via CTI → IVR/PBX failover e.g. ViciDial → voicemail). HMAC-signed webhooks.

## Australian failure modes (gold for client expectation-setting)

- **Phonetic/WER drift on AU suburb names** (e.g. *Joondalup, Innaloo*) — non-rhotic accents raise word-error-rate, can misroute intent. Directly relevant to Perth deployments — set client expectations + tune the knowledge base for local place names.
- **Language-classifier drift** on code-switching mid-sentence.
- **Outbound callback sync failures** under concurrent stress (race conditions / SIP handshake) — flagged in practitioner/Reddit audits.

## Competitive TCO (10,000 min/mo cohort)

| Platform | Monthly TCO | Note |
|---|---|---|
| **Trillet (Agency)** | **$1,499** | $299 + 10k×$0.12; unlimited sub-accounts, full compliance |
| Synthflow (Agency) | $2,600 | high fixed fee + required external CRM |
| VoiceAIWrapper (Growth) | $1,799 | Vapi pass-through double-billing |
| ChatDash (Agency) | $1,750 | fragmented add-ons (HIPAA, Voiceflow, Retell) |
| Stammer AI (Agency) | $1,897 | voice as add-on, weighted rate |

## How Good AI uses this

- **Margin story / white-label pitch:** Trillet Agency at $1,499 all-in vs $1,750–$2,600 for wrapper competitors is the cost-defensibility backbone for the resale model.
- **Honest local positioning:** lead client onboarding with the AU-accent WER caveat + place-name tuning — "a real Perth mate who tunes it for how your customers actually talk" ([[wiki/comms/_voice-guide]] voice).
- Reconciles [[wiki/projects/goodai-voice]] platform questions.
