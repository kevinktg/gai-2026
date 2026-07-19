---
type: source
title: "Lean Proposal Logic (Ideate 63-73)"
status: draft
created: 2026-07-17
updated: 2026-07-17
tags: [source, proposal, sales, voice, kismet, methodology]
raw_files: [".raw/ideate-63 (2).txt", ".raw/ideate-73.txt"]
---

# Lean Proposal Logic (Ideate 63-73)

Two near-duplicate raw source files, both prompt-execution transcripts for a client-proposal drafting exercise. Ingested together as one source page because the substantive content is identical — only line-wrapping/whitespace formatting differs.

## Provenance

| File | Size | Modified | Formatting |
|---|---|---|---|
| `.raw/ideate-63 (2).txt` | 4,239 B | 2026-07-14 | Multi-line paragraphs (prompt instructions broken across lines) |
| `.raw/ideate-73.txt` | 4,215 B | 2026-07-07 23:38 | Same text, collapsed to single-line paragraphs |

> [!note] Duplicate provenance unverified
> No `ideate-63.txt` (without the `(2)` suffix) exists in `.raw/`, and content is byte-identical modulo whitespace. Most likely both are exports of the same idea-capture entry at different times/tools. `[NEEDS KEV]` — confirm whether these are genuinely two separate ideation events or one duplicated export; do not treat as two independent data points.

## What's in the source

Two paired "prompt executed" transcripts, each a reusable proposal-drafting template plus one worked example:

### 1. "Lean Proposal Logic" prompt → concept: [[Lean Proposal Logic]]

Structure: Direct Acknowledgment → The Correction → The Lean Path → Transparency statement. Worked example responds to a hypothetical client proposal for "a bespoke, enterprise-grade AI voice and automation architecture" (implied Tier-1 consultancy build, custom multi-system ERP orchestration, usage-based API pass-through billing, **AUD $15,000+** implementation cost).

The counter-offer: **Good AI Tier 1 Hybrid Packaged Solution** — [[Retell AI]] layered with [[Deepgram]] Nova 2 STT and Australian [[Twilio]] telephony. Claims: 100% of automated lead capture / document chasing / **3.1% Word Error Rate (WER)** Australian-accent-accuracy goals, at **$2,750 setup + $495/mo fixed retainer** (vs the $15K+ alternative). See [[Tier 1 Hybrid Packaged Solution]].

> [!contradiction] Stack conflicts with confirmed Trillet decision
> This proposal's backend is **Retell AI + Deepgram Nova 2 + Twilio**. Existing canon ([[Trillet]], [[Voice Offer]], and the 2026-07-06 lint fix E3 on `entities/Good AI.md`) confirms **[[Trillet]]** as the sole voice backend — Retell/Deepgram/Twilio were explicitly evaluated and **eliminated** as alternatives ("Vapi eliminated... Retell/Deepgram/Twilio alternatives" removed from canon per `meta/lint-report-2026-07-06.md`). Also note `sources/Business Plan 2026-27 v2.md` still carries this exact fork as an open `[NEEDS KEV]` item ("Trillet (current) vs Retell + Deepgram + Twilio (alternative)"). This source is either (a) evidence the fork is still live for at least one client pitch, or (b) a stale/exploratory draft predating the Trillet decision. `[NEEDS KEV]` — confirm which stack is quoted to clients going forward; do not use both in parallel client-facing material.

### 2. "Project Proposal Optimization" prompt → applied to Kismet B2B Super-Aggregator Transformation

Structure: Utility Filter (which requested features = 80% of value) → 'Keep It Simple' (KIS) Clause (2 features to cut) → Honesty Statement (2-paragraph client-facing rationale).

Worked example, project named **"Kismet B2B Super-Aggregator Transformation"**:

- **80% value features kept:** Tier 1 Local Semantic Website Bot (intercepts unqualified traffic) + T3 Multi-Tool Agent via [[n8n]] (automates interactive document checklists + compliance logging) — claimed to reclaim **10 hrs/week/agent** of unbillable admin capacity.
- **Cut #1:** Custom Google Apps Script for Meta Lead Ingestion (parses Facebook Lead Ads JSON, formats phone numbers) → replaced with **[[Airtable]] native Incoming Webhooks** + formula-field E.164 phone sanitization. Rationale: avoids maintaining custom code against Meta API drift.
- **Cut #2:** Usage-based pass-through AI voice pricing to downstream SME partners → replaced with a fixed **Hybrid Pricing Model**: flat **$495/mo retainer for 300 minutes**. Rationale: protects partner cash-flow predictability ("billing fear" = adoption killer) and preserves the upfront **"Pitch Wedge" diagnostic fee ($5,000)** as the primary revenue engine.

> [!warning] Ambiguous relationship to the (dead) Kismet Finance Group engagement
> The wiki's existing [[Kismet]] / [[Kismet Finance Group]] record documents a **dead, torn-down** ~3-month engagement (Mar–May 2026) with a **$10,000 unpaid milestone** — the client dismantled the system after Kevin took an overseas contract. This new document names a project **"Kismet B2B Super-Aggregator Transformation"** with different technical components (Tier 1 Local Semantic Website Bot, T3 Multi-Tool Agent, Airtable webhooks) than what KFG's teardown record describes (11 n8n workflows, 6 Notion databases, Twilio+Trillet voice, door-knocking system). `[NEEDS KEV]` — is this (a) a real active pitch to revive/re-scope the Kismet relationship, (b) a hypothetical/template exercise using "Kismet" as a placeholder name, or (c) an unrelated new prospect that happens to share the name? Do not assume revival of the KFG relationship without confirmation — the $10K unpaid milestone and unsigned-contract history make this commercially sensitive.

> [!contradiction] Airtable reintroduction conflicts with "superseded" status
> `entities/Airtable.md` currently records Airtable as **superseded**, replaced by [[Notion]] in the Kismet stack on 2026-03-09. This source proposes reintroducing Airtable (Incoming Webhooks) for lead ingestion in the same "Kismet" naming context. `[NEEDS KEV]` — clarify whether this is a deliberate stack reversal or a naming coincidence with the earlier superseded tool.

## Anti-fabrication note

Per AGENTS.md hard rules, neither the "Tier 1 Hybrid Packaged Solution" nor the "Kismet B2B Super-Aggregator Transformation" scope is treated as canon SKU/offer catalog material here — these are prompt-drafting exercise outputs, not a PRD or signed proposal. Filed as `status: raw` monetization/methodology material pending Kev confirmation.

## Connections

- [[Lean Proposal Logic]] — the drafting methodology extracted from this source
- [[Tier 1 Hybrid Packaged Solution]] — the pricing/stack idea extracted from this source
- [[Retell AI]] · [[Deepgram]] · [[Twilio]] — vendors named in the proposed alternative stack
- [[Trillet]] · [[Voice Offer]] — existing canonical voice backend/offer this contradicts
- [[Kismet]] · [[Kismet Finance Group]] · [[Airtable]] · [[n8n]] — entities touched by the Super-Aggregator proposal
- [[sources/Business Plan 2026-27 v2]] — carries the same open Trillet-vs-Retell+Deepgram fork as `[NEEDS KEV]`
