---
type: decision
status: disputed
decided: 2026-07-06
created: 2026-07-19
updated: 2026-07-19
tags: [decision, voice, trillet, vendor, disputed]
sources: ["[[Trillet]]", "[[Good AI Market Strategy Refinement]]", "[[Voice Agent Architecture Deep Dive]]", "[[Lean Proposal Logic (Ideate 63-73)]]", "[[Business Plan 2026-27 v2]]"]
---
# Trillet Voice Stack Decision

**Decision:** [[Trillet]] is the sole confirmed voice-agent backend for [[Good AI]]'s voice offer — Vapi, and the Retell AI + Deepgram + Twilio alternative, were evaluated and eliminated from canon.

**Rationale:** Margin math is CFO-decisive. Per [[Good AI Market Strategy Refinement]] (2026-06-03, confidence 9.5/10): Vapi's true cost is $0.30–0.33/min once STT+LLM+TTS+telephony are stacked, which makes the $149 Basic tier lose ~$99/mo/client, and even the $499 Pro tier nets only 0.6% margin. Trillet's all-inclusive $0.09–0.12/min flips this to 46.3% (Basic) / 67.9% (Pro) gross margin. [[Voice Agent Architecture Deep Dive]] corroborates on cost-defensibility grounds: Trillet Agency totals $1,499/mo TCO at 10,000 min vs $1,750–$2,600 for wrapper competitors (Synthflow, ChatDash, Stammer AI), because Trillet is a native GKE platform, not a stitched-together wrapper. This elimination of Retell/Deepgram/Twilio as alternatives was formalized in the 2026-07-06 lint fix (E3) referenced on the [[Trillet]] and [[Good AI]] entity pages.

**Alternatives considered:** Vapi was the original backend candidate and was rejected purely on unit economics (true cost too high to sustain the $149/$499 tiers). Retell AI + Deepgram Nova 2 + Twilio (Australian telephony) was evaluated as a second alternative — cheaper headline pricing but no comparable consolidated-platform cost/compliance story — and was likewise removed from canon on 2026-07-06.

> [!contradiction] Reopened 2026-07-17
> [[Lean Proposal Logic (Ideate 63-73)]] pitches a "Tier 1 Hybrid Packaged Solution" built on Retell AI + Deepgram Nova 2 + Twilio ($2,750 setup + $495/mo) for a specific client proposal — the exact stack eliminated in the 2026-07-06 lint fix. [[Business Plan 2026-27 v2]] also still carries "Trillet (current) vs Retell + Deepgram + Twilio (alternative)" as an open `[NEEDS KEV]` item, meaning the fork was never fully closed at the business-plan level either. `[NEEDS KEV: R-K6]` — confirm whether Trillet remains the sole quoted backend for all client-facing proposals, or whether this is a deliberate, scoped exception. Status set to **disputed** pending Kev's resolution; do not treat this decision as fully locked until R-K6 closes.
