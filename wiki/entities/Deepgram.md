---
type: entity
entity_type: vendor
title: "Deepgram"
created: 2026-07-17
updated: 2026-07-17
tags: [entity, vendor, stt, voice, proposed, stack-alternative]
status: proposed
sources: ["[[sources/Lean Proposal Logic (Ideate 63-73)]]", "[[sources/Voice Agent Architecture Deep Dive]]"]
---

# Deepgram

Speech-to-text vendor. Appears in two different contexts in this vault:

1. **As a Trillet sub-component** — `entities/Trillet.md` lists "STT: Deepgram / Whisper" as part of the confirmed Trillet GKE stack (Trillet consumes Deepgram internally).
2. **As a standalone proposed alternative** — [[sources/Lean Proposal Logic (Ideate 63-73)]] proposes "Deepgram Nova 2" directly (paired with [[Retell AI]] and [[Twilio]], bypassing Trillet) in the **Tier 1 Hybrid Packaged Solution**, claiming 3.1% WER on Australian accents.

> [!note] Two different integration depths — don't conflate
> Deepgram-via-Trillet (canonical, confirmed) and Deepgram-direct-via-Retell (one proposal draft only) are architecturally different decisions. `[NEEDS KEV]` — clarify which model is being quoted to which clients.

## Connections

- [[Trillet]] — uses Deepgram as an internal STT component (canonical)
- [[Retell AI]] · [[Twilio]] — paired vendors in the proposed direct-stack alternative
- [[Tier 1 Hybrid Packaged Solution]] — the offer concept using Deepgram Nova 2 directly
- [[sources/Voice Agent Architecture Deep Dive]] · [[sources/Lean Proposal Logic (Ideate 63-73)]]
