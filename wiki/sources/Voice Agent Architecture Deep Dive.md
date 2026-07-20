---
type: source-summary
title: "Voice Agent Architecture Deep Dive"
created: 2026-07-06
updated: 2026-07-20
tags: [source, voice, trillet, architecture, competitive, compliance, good-ai]
status: ingested
source_file: .raw/voice-agent-architecture-deep-dive.md
source_of_record: "Voice Agent Architecture Deep Dive.docx (2026-06-06), ingested 2026-06-08"
---

# Voice Agent Architecture Deep Dive

Technical, regulatory, and competitive teardown of **[[Trillet]]** — legal entity **Zerodue AI Pty Ltd**, Cremorne/Melbourne VIC, founded 2024. Source states its own confidence scores: operational 0.94, evidence reliability 0.92. Recorded as source states.

> [!key-insight] The defensibility argument
> A 5-component wrapper stack at 99.5% each compounds to **~97.5%** effective uptime — roughly 18 hours of downtime a month. Consolidating the middle layers is what buys the SLA. This is the entire commercial case for a native platform over an assembled one, and it is the argument [[Good AI]] resells.

## Architecture

Native integrated platform on **Google Kubernetes Engine** — not a wrapper over public APIs. Reasoning engine is **Gemini in Vertex AI** at zero temperature. Event broker in Go/Rust. STT via [[Deepgram]]/Whisper; TTS via Cartesia/ElevenLabs.

**Resolved question:** ElevenLabs does **not** replace Trillet — it is the TTS layer *inside* a Trillet-style stack. The orchestration and compliance platform is the separate, harder thing. See [[Voice Operating Layer]].

Dynamic conversation framework with no visual-flowchart parsing, avoiding 300-500ms of latency. Features: **Crews** multi-agent hand-off (receptionist → reservation mid-call), five structured objection classes (Price / Timing / Trust / Competition / Authority), and auto context ingestion — a trained agent deployable in under 5 minutes by scraping site + reviews.

**Resiliency:** active-active APAC/NA/EMEA, HMAC-signed webhooks, and a structured degradation hierarchy — full AI → AI-intake-to-human-queue via CTI → IVR/PBX failover (e.g. ViciDial) → voicemail.

Flat **$0.12/min** across tiers (self-hosted GKE, no upstream markup). Sub-1.5s response latency under peak load.

## The SLA discrepancy — origin traced

> [!contradiction] 99.99% vs 99.97% — this document is the source of the wrong figure
> This doc asserts **99.99%, contractually/financially backed**. Trillet's own published site says **99.97%**, which [[sources/Good AI SEA Business Plan Redraft]] (2026-05-25) confirms and which `entities/Trillet.md:72` holds as canonical.
>
> The source itself flags the conflict and answers it: *"anchor to Trillet's own published SLA, not the research doc."* That instruction was not followed — the 99.99% figure propagated into [[Voice Operating Layer]] and survived there until **2026-07-20**, when lint check 3 corrected it to 99.97% / ~13 min.
>
> **Use 99.97% in all client-facing communication and internal modelling.** The 99.99% number exists only here, in a research document that told us not to use it.

## Australian failure modes

Client expectation-setting material, and the most locally valuable part of the document:

- **Phonetic / word-error-rate drift on AU suburb names** — *Joondalup*, *Innaloo*. Non-rhotic accents raise WER and can misroute intent. Directly material to Perth deployments: tune the knowledge base for local place names before go-live.
- **Language-classifier drift** on mid-sentence code-switching.
- **Outbound callback sync failures** under concurrent stress — race conditions / SIP handshake, flagged in practitioner audits.

## Competitive TCO — 10,000 min/month cohort

| Platform | Monthly TCO | Note |
|---|---|---|
| **Trillet (Agency)** | **$1,499** | $299 + 10k × $0.12; unlimited sub-accounts, full compliance |
| VoiceAIWrapper (Growth) | $1,799 | Vapi pass-through double-billing |
| ChatDash (Agency) | $1,750 | fragmented add-ons (HIPAA, Voiceflow, Retell) |
| Stammer AI (Agency) | $1,897 | voice as add-on, weighted rate |
| Synthflow (Agency) | $2,600 | high fixed fee + required external CRM |

## How Good AI uses this

**Margin story.** Trillet Agency at $1,499 all-in against $1,750-$2,600 for wrapper competitors is the cost-defensibility backbone of the resale model behind [[Voice Offer]] and [[Voice Managed Tiers]].

**Honest local positioning.** Lead client onboarding with the AU-accent WER caveat and place-name tuning rather than hiding it — the differentiator is being the operator who tunes for how Perth customers actually talk. Consistent with the transparency posture in [[sources/Engagement Terms]] and the [[Brand System]] voice.

> [!contradiction] Stack still disputed (R-K6)
> This document underpins [[Trillet Voice Stack Decision]], which the 2026-07-17 [[Lean Proposal Logic]] draft reopened by proposing [[Retell AI]] + [[Deepgram]] + [[Twilio]] instead. Unresolved — see [[NEEDS-KEV Register]].

## Related

[[Trillet]] · [[Voice Operating Layer]] · [[Voice Offer]] · [[Voice Managed Tiers]] · [[Trillet Voice Stack Decision]] · [[Deepgram]] · [[Retell AI]] · [[Twilio]] · [[Three-Tier Trust Framework]] · [[sources/Good AI SEA Business Plan Redraft]] · [[Operations SOP]] · [[Good AI]] · [[Kevin Tan]]
