---
type: concept
title: "Lean Proposal Logic"
created: 2026-07-17
updated: 2026-07-17
tags: [concept, methodology, sales, proposal, ip]
status: active
---

# Lean Proposal Logic

A proposal-drafting methodology captured as a reusable prompt template in [[sources/Lean Proposal Logic (Ideate 63-73)]]. Two paired structures, both aimed at cutting client-proposal cost/complexity while staying transparent about why.

## Structure 1 — "Lean Proposal Logic"

1. **Direct Acknowledgment** — "I have reviewed your proposal for [Task]."
2. **The Correction** — "While [Feature X] is popular, your current data volume does not justify the AUD [Price] implementation cost."
3. **The Lean Path** — "We will instead deploy [Simpler Feature Y]. This achieves [Percentage]% of your goal at [Fraction] of the cost."
4. **Transparency** — "My goal is your long-term operational efficiency, not a one-time setup fee."

Worked example in the source: counters a hypothetical $15,000+ bespoke enterprise voice/automation build with the [[Tier 1 Hybrid Packaged Solution]] ($2,750 + $495/mo).

## Structure 2 — "Project Proposal Optimization"

1. **Utility Filter** — identify which requested features provide 80% of the value.
2. **'Keep It Simple' (KIS) Clause** — identify 2 features that are over-engineered for current scale.
3. **The Honesty Statement** — 2-paragraph client-facing explanation of why those features are cut, protecting client capital and reducing technical debt.

Worked example: the "Kismet B2B Super-Aggregator Transformation" proposal — cuts a custom Google Apps Script (replaced with [[Airtable]] native webhooks) and usage-based pass-through voice pricing (replaced with a fixed retainer), see [[sources/Lean Proposal Logic (Ideate 63-73)]] for full detail.

## Status

Captured as methodology/IP, not yet cross-validated against other sales collateral (`sources/Sales SOP.md`, `sources/Marketing SOP.md`). No conflicts found with existing SOPs on first pass — this is a drafting-tone framework, not a process change.

## Operationalised as a skill

Structure 1 is embedded verbatim as Phase 3B of [[sources/SMB AI Opportunity Audit Skill]] — the four beats (Direct Acknowledgment → Correction → Lean Path → Transparency) are the required close of every audit that skill produces. This upgrades the framework from drafting tone to enforced deliverable structure: the audit pipeline cannot terminate without it.

The skill adds a constraint this page does not carry — recommendations resting on unanswered Phase 1 questions must propagate an explicit `ASSUMPTION` label into the memo. Applying Lean Proposal Logic without that guard produces a confident lean proposal grounded in nothing, which is the failure mode [[sources/The Transparency Logic]] prices as the unbounded branch.

## Connections

- [[sources/Lean Proposal Logic (Ideate 63-73)]] — origin source
- [[sources/SMB AI Opportunity Audit Skill]] — executable form; Structure 1 = its Phase 3B
- [[Tier 1 Hybrid Packaged Solution]] — the offer produced using this framework's Structure 1
- [[Sales SOP]] — related but distinct (process vs drafting-tone methodology)
- [[sources/Engagement Terms]] — the contractual counterpart; lean scope only holds if variations are written and quoted ([[Scope Discipline]])


> Worked example: the lean proposal in [[sources/Demo Audit Allied Health]] applies this structure end-to-end (Direct Acknowledgment -> Correction -> Lean Path -> Transparency).