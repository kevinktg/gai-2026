---
type: source-summary
title: "Pricing Canon Service List"
created: 2026-07-06
updated: 2026-07-20
tags: [source, pricing, register, canon, anti-fabrication, good-ai]
status: ingested
source_file: .raw/pricing-canon-service-list.md
source_of_record: "PRICING-CANON.md (2026-06-12) + SERVICE-LIST.md (2026-06-14)"
---

# Pricing Canon Service List

Two paired registers. **PRICING-CANON.md** (2026-06-12) is the single-source-of-truth register; **SERVICE-LIST.md** (2026-06-14) renders concrete tiers, treating [[Financials 2026]] as authoritative and flagging gaps.

> [!key-insight] The anti-fabrication law
> Every customer-facing price slot reads `[NEEDS KEV: launch pricing]` until Kev finalises it. **No stale figure is carried forward.** The register's purpose is not to hold prices — it is to prevent a number from acquiring authority by being repeated.
>
> This is the pricing-layer instance of the same discipline as [[Fabrication Threshold]] and the `[NEEDS USER]` rule: an unestablished value must stay visibly unestablished rather than quietly becoming canon. Compare the SLA figure in [[sources/Voice Agent Architecture Deep Dive]], which propagated for six weeks precisely because nothing enforced this rule on it.

## The live tension

**[[Financials 2026]] publishes concrete prices. PRICING-CANON declares none canon yet.** Both are current, and the source names the conflict rather than resolving it.

Working resolution the source specifies:

- **Provisional-launchable** — published voice and build tiers ([[Voice Managed Tiers]], [[Build Offers]]) may be quoted.
- **`[NEEDS KEV]` behind "Book a call"** — [[Fractional AI Architect]], [[Lead Engine]], and Mid/Custom tiers. Not quotable.
- **$149 = 800 minutes** — use 800; confirm. This is the single most-repeated figure in the vault and it still carries a confirm flag.

## Why this page matters to the offer stack

It is the gate every priced artifact passes through. [[sources/Demo Audit Allied Health]] quotes AUD ex-GST bands, [[sources/NotebookLM Workshop One-Pager]] quotes $2,400 + GST, and [[sources/Engagement Terms]] commits to [[40-40-20 Payment Structure]] — all three inherit their authority from this register, and all three are drafts until it resolves.

[[Pricing Canon Decision]] locks the structural rules (7 tiers $149-$499/mo, the anti-fabrication law itself); this register holds the still-open slots underneath it. [[Testimonial Discount Decision]] governs the only sanctioned discount — 20%, in exchange for testimonial and case-study rights, per [[Sales SOP]].

> [!gap] Open
> `[NEEDS KEV]`: confirm $149 = 800 min · finalise fractional / lead-engine / Mid / Custom pricing · reconcile the Financials-2026-vs-PRICING-CANON authority question so downstream drafts can leave draft status. See [[NEEDS-KEV Register]].

## Related

[[Financials 2026]] · [[Pricing Canon Decision]] · [[Voice Managed Tiers]] · [[Build Offers]] · [[Fractional AI Architect]] · [[Lead Engine]] · [[Grant-Ready Suite]] · [[Testimonial Discount Decision]] · [[Sales SOP]] · [[sources/Engagement Terms]] · [[sources/Demo Audit Allied Health]] · [[sources/NotebookLM Workshop One-Pager]] · [[Fabrication Threshold]] · [[Good AI]]

## Downstream artifacts that inherit this law

- [[Client-Facing Assets]] — the one-pager + services sheet render every price as `[NEEDS KEV]` per this register.
- [[ASAP Money Playbook Jun2026]] — its indicative $1.5K/$3.5K/$5K tiers are exactly the kind of unsanctioned figure this register quarantines; see [[Cash-Bridge Playbook]].
