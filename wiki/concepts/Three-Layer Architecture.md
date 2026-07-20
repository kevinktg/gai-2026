---
type: concept
title: "Three-Layer Architecture"
created: 2026-07-16
updated: 2026-07-16
tags: [concept, kismet, architecture, pattern]
status: seed
---

# Three-Layer Architecture

Reference architecture separating a flexible **Relational Brain** (data layer, People vs Deals), **Visual Logic Nerves** (integration/automation layer), and a **Control Room Face** (centralised admin dashboard).

## Why it matters
Reusable delivery blueprint. Note: the workshop framed the integration layer as Make.com, which conflicts with the [[n8n]] stack actually deployed.

## Related
- [[Kismet Strategy Workshop May2026]] · [[Capital Expenditure Trap]] · [[SME Agentic Automation Architecture]]

## Operator-side doctrine

[[sources/Solo Founder Architecture]] argues the local-first case for the execution layer: own the infrastructure rather than rent per-seat SaaS (the CapEx-vs-OpEx inversion), and treat the LLM↔system bridge as the security boundary — NSA Nov-2024 threat model, tool poisoning, unverified task propagation.

