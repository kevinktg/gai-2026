---
type: source-summary
title: "Kismet Phase 3 Stack Integration"
created: 2026-07-16
updated: 2026-07-16
tags: [source, kismet, architecture, phase-3, n8n, notion, slack, justcall, compliance]
status: active
source_file: kismet-phase3-stack-integration.md, kismet-tech-stack-overview.md
---

# Kismet Phase 3 Stack Integration

The authoritative technical blueprint (2026-03-09) for [[Kismet Finance Group]]'s **Door Knocking & Area Movement** build (weeks 5–6). All Kismet delivery work flows from this document. It folds in the companion *Tech Stack Overview* (same date) — a plain-language briefing of the same architecture with no distinct facts.

## Architecture

Field reps (phone-first) share via Google Maps into Google/Notion Forms → webhook → [[n8n]] orchestrator, which fans out to [[Notion]] (database/UI), Slack MCP (alerts/agentic), and [[JustCall]] (telephony + AI). JustCall's `call.summary.completed` webhook feeds back into n8n; Notion drives the suburb-level reporting dashboard.

| Layer | Tool | Role |
|---|---|---|
| Orchestration | [[n8n]] v2.0 | Central nervous system — decoupled save/publish, AI building |
| Data + UI | [[Notion]] | Operational cockpit, single source of truth, People / Household records |
| Capture | Google Forms / Notion Forms | Phone-first ingestion, max 5 qualitative questions |
| Comms | Slack with MCP Server | Agentic LLM access to channels/files vs deterministic Web API |
| Telephony | [[JustCall]] v2 | Calls, AI Number Health & Smart Recommendations (Jan 2026) |

## Phase 3 mandate

- **Workflow:** [[Door Knocking and Area Movement System]]
- **Hierarchy:** Campaign → Suburb → Street/Run, status `Planned | Active | Completed`
- **Philosophy:** phone-first, native Google Maps only — no custom mobile app
- **Capture rule:** 5 qualitative questions max + auto-captured address, contact, rep ID, interest level
- **Output:** Suburb-Level Reporting dashboard driving resource allocation

## Regulatory anchors

The build is bound by the [[Australian AI Compliance Triad 2026]] — APRA CPS 230, WA PRIS Act 2024 (commences 1 July 2026; IPP 10 requires transparency + human intervention for Automated Decision-Making; offshore non-sovereign processing = breach), and AUSTRAC Tranche 2. All three force Australian data residency and auditable AI decisions.

> [!contradiction] PRIS Act scope
> This document treats the WA PRIS Act 2024 as fully binding — the driver for Australian data residency. But [[PRIS Act Scope Correction]] records a WA exemption for private SMEs at 10/10 confidence. `[NEEDS USER: is KFG in-scope for PRIS, or do the delivery docs over-claim the obligation?]`

## Notable architectural calls

- **n8n is the central nervous system**, not Notion's native automations (which have strict architectural limits).
- **Slack MCP Server** replaces the traditional Slack Web API for agentic flows — native context, runtime tool discovery.
- **JustCall webhooks do NOT guarantee sequential delivery** — deduplicate via the JustCall cryptographic ID property.
- **Notion data residency** is flagged as a "highly complex variable" for AU firms — an open architectural risk.

> [!contradiction] Canonical integration tool
> This shipped build uses [[n8n]] (11 workflows delivered). The [[Kismet Strategy Workshop May2026]] instead mandates [[Make.com]] as the exclusive integration layer. `[NEEDS USER: which tool is canonical for Kismet?]`

## Connections

- [[Kismet]] — the channel (same entity as [[Kismet Finance Group]])
- [[Kismet Finance Group]] — the delivery client
- [[Kismet Low-Code Stack Validation]] — superseded predecessor (Airtable + Make)
- [[Kismet Compliance Training Mar2026]] — the operational enforcement layer
- [[Door Knocking and Area Movement System]] — the workflow this stack runs
- [[Australian AI Compliance Triad 2026]] — the regulatory frame
- [[Regulatory Fortress]] — the compliance posture the stack enforces
- [[n8n]] · [[Notion]] · [[JustCall]] — the core delivered stack
