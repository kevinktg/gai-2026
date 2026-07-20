---
type: monetization
status: raw
passive: low
created: 2026-07-19
updated: 2026-07-19
tags: [monetization, voice, proposal, unconfirmed, contradicts-canon]
sources: ["[[sources/Lean Proposal Logic (Ideate 63-73)]]", "[[concepts/Tier 1 Hybrid Packaged Solution]]"]
---

# Tier 1 Hybrid Packaged Solution

**What:** A packaged voice + automation offer built on [[Retell AI]] + [[Deepgram]] Nova 2 STT + Australian [[Twilio]] telephony, pitched in a single client-proposal draft as a lean alternative to a bespoke $15,000+ enterprise build. Full detail: [[Tier 1 Hybrid Packaged Solution]] concept page.

**Pricing evidence:**
- **$2,750 setup + $495/mo fixed retainer** (vs. the $15K+ bespoke alternative it was pitched against)
- Claims: 100% of automated lead capture / document chasing / **3.1% Word Error Rate** AU-accent-accuracy goals — WER methodology and source unstated, unverified
- Source: one worked example inside [[sources/Lean Proposal Logic (Ideate 63-73)]], a prompt-execution transcript, not a signed proposal or PRD

**Status rationale:** `raw` (matches existing [[Tier 1 Hybrid Packaged Solution]] concept-page frontmatter). This is a single AI-drafted proposal exercise, not confirmed as ever quoted to a real client — per the source page's own anti-fabrication note: "neither... is treated as canon SKU/offer catalog material here — these are prompt-drafting exercise outputs, not a PRD or signed proposal." It also **directly contradicts confirmed canon**: [[Trillet]] was established as the sole voice backend, with Retell/Deepgram/Twilio explicitly evaluated and eliminated per the 2026-07-06 lint fix (lint-report-2026-07-06.md, item E3). `sources/[[sources/Business Plan 2026-27 v2]].md` still carries this exact Trillet-vs-Retell+Deepgram fork as an open item.

**Flag R-K6** `[NEEDS KEV]`: confirm which voice stack (Trillet, or Retell+Deepgram+Twilio) is actually being quoted to clients — the two cannot coexist in client-facing material without reconciling compliance coverage (Trillet carries SOC2II/ISO27001/HIPAA/GDPR/TCPA; unclear if the Retell/Deepgram/Twilio combination carries equivalent AU compliance).

**Passive rationale:** `low` (matches concept-page frontmatter). Fixed retainer of $495/mo for 300 min-class usage still requires active reconciliation against a second, parallel vendor stack and unresolved compliance verification — not a clean passive line until the stack question is settled one way or the other.

## Related

- [[Tier 1 Hybrid Packaged Solution]] — full concept page
- [[Voice Managed Tiers]] — the canonical monetization tracker this idea directly contradicts
- [[Lean Proposal Logic]] — the drafting methodology that produced this offer
- [[Retell AI]] · [[Deepgram]] · [[Twilio]] — proposed vendor stack
- [[Trillet]] — confirmed canonical vendor this idea would replace
