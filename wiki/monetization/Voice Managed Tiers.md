---
type: monetization
status: researched
passive: high
created: 2026-07-19
updated: 2026-07-19
tags: [monetization, voice, offer, trillet, subscription]
sources: ["[[sources/Good AI SEA Business Plan Redraft]]", "[[sources/Financials 2026]]", "[[sources/Launch Direction]]", "[[sources/Company Canon 2026-06]]"]
---

# Voice Managed Tiers

**What:** [[Good AI]]'s managed voice-agent subscription product, built on the [[Trillet]] backend. See [[Voice Offer]] for the full concept page — this page tracks it strictly as a monetization line item. Per [[Company Canon 2026-06]], Voice is explicitly **"vertical-selective, not consumer flagship"** — the two canonical lead offers are [[Build Offers]] and [[Fractional AI Architect]].

**Pricing evidence:**
- 7 tiers, **$149–$499/mo** range (canonical per [[sources/Good AI SEA Business Plan Redraft]])
- Documented tiers: Basic $149/mo (800 min, 46.3% GM), Mid $299/mo (minutes `[NEEDS KEV — TBC]`), Pro $499/mo (2,000 min, 67.9% GM) — [[sources/Financials 2026]]
- Backend cost: Trillet Studio $99/mo flat + $0.12/min overage + $5/mo per extra phone number
- [[sources/Launch Direction]] lists Voice Basic ($149/mo) and Voice Pro ($499/mo) as part of the "launchable now — priced" offer stack (P1 = Shopify live gate, not yet crossed as of this ingest)
- Demo line live: 08 7741 4191 ("Darling Good")

**Status rationale:** `researched`. Pricing is canonical (confirmed across three independent sources: SEA Business Plan, Financials 2026, Launch Direction) and margin/unit-economics modelling is complete (payback 1.7–2.4mo, churn target <5%/mo, LTV $15–25K). However there is no evidence in the corpus of an actual paying subscriber under this tier structure — Shopify storefront (P1) and goodai.au (P2) launch gates are both still open per [[sources/Launch Direction]]. Not `validated` until a real subscriber signs at these prices; not `live` until delivery is confirmed.

**Passive rationale:** `high`. Once a client is onboarded, the Trillet-backed agent handles calls autonomously; only "post-go-live watch/tune/maintain" is optional founder time (per [[Voice Offer]]). Recurring subscription revenue with minimal per-unit marginal effort.

> [!contradiction] Competing stack/pricing in a 2026-07-17 draft
> [[sources/Lean Proposal Logic (Ideate 63-73)]] pitches a differently-priced, differently-backed offer (see [[Tier 1 Hybrid Packaged Solution]] tracker page) — $2,750 setup + $495/mo fixed, on Retell AI + Deepgram + Twilio, not Trillet. This does not match the $149–$499/mo Trillet tiers above. `[NEEDS KEV]` (flag R-K6) — confirm which stack/pricing is actually quoted to clients.

## Related

- [[Voice Offer]] — full concept page (tiers, positioning, unit economics)
- [[Trillet]] — backend vendor
- [[Financials 2026]] — margin table
- [[Grant-Ready Suite]] — bundles this offer for WA grant-eligible clients

## Cost basis and pricing authority

[[sources/Voice Agent Architecture Deep Dive]] gives the margin story: Trillet Agency all-in at **\,499/mo** for a 10,000-min cohort against \,750-\,600 for wrapper competitors (Synthflow, VoiceAIWrapper, ChatDash, Stammer AI). Flat \.12/min with no upstream markup.

[[sources/Pricing Canon Service List]] governs what may be quoted: published voice tiers are **provisional-launchable**, and **\ = 800 min still carries a confirm flag**.

