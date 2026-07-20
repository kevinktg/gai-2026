---
type: entity
title: "n8n"
created: 2026-07-16
updated: 2026-07-16
tags: [entity, product, orchestration, kismet, stack]
status: active
---

# n8n

Workflow orchestrator; the "central nervous system" of the [[Kismet Phase 3 Stack Integration]] stack (v2.0), chosen over Notion native automations. 11 workflows shipped for Kismet. Also Kevin's own NAS-hosted automation backbone.

A 2026-07-17 proposal draft ([[sources/Lean Proposal Logic (Ideate 63-73)]]) proposes a "T3 Multi-Tool Agent" configured via n8n to automate interactive document checklists and compliance logging, claimed to reclaim 10 hrs/week/agent of admin capacity — unconfirmed, part of the "Kismet B2B Super-Aggregator Transformation" pitch, see [[Tier 1 Hybrid Packaged Solution]] and [[Lean Proposal Logic]].

## Related
- [[Kismet Phase 3 Stack Integration]] · [[Notion]] · [[JustCall]] · [[SME Agentic Automation Architecture]] · [[sources/Lean Proposal Logic (Ideate 63-73)]]

## Source lineage

n8n is the orchestration layer in Good AI's delivery architecture per [[sources/SME Automation Strategy Research Plan]]: Next.js portal → middleware → **n8n webhook (async, `session_id`)** → Gemini → MCP → GWS CLI → Supabase. That source also carries the critical operational warning — **never store OAuth tokens in n8n's credential store**; it is a single point of catastrophic failure and an npm supply-chain target. Use an external secrets manager with ephemeral per-execution tokens. Long-running jobs use the Wait-node + `resume_url` 'Teleport' pattern for human-in-the-loop approval.

## Independent market validation

[[AI Workflow Platform Analysis]] (Jul 2026) independently names n8n the **default orchestration layer** for AI workflows — a $2.5B Series-C category (Oct 2025), 400+ integrations, 220 execs/sec in queue mode, SOC 2 Type 2. It places n8n as the "orchestration" tier of [[Layered Stack Architecture]] (paired with [[Dify]] for reasoning) and repeats the same credential-store warning verbatim. Corroborates the [[SME Agentic Automation Architecture]] choice rather than competing with it.


## Security boundary

The 'Fragile Bridge' framing that governs how n8n is wired here originates in [[sources/Solo Founder Architecture]] — tool poisoning and unverified task propagation as the named failure modes. [[sources/SME Automation Strategy Research Plan]] turns that doctrine into the concrete rule: **never store OAuth tokens in n8n's credential store.**

