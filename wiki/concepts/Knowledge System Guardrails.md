---
type: concept
title: "Knowledge System Guardrails"
created: 2026-07-19
updated: 2026-07-19
tags: [concept, guardrails, compliance, data-governance, good-ai]
status: active
sources: ["[[sources/NotebookLM Workshop One-Pager]]"]
---

# Knowledge System Guardrails

The default, non-negotiable data rules Good AI configures and *trains* (not just states) into every [[AI Knowledge-Ops Day]] build.

1. **No patient health information in any notebook, ever.** The system handles *business* knowledge; clinical data stays in the practice's clinical software. Configured + trained, not merely stated.
2. **Access control + offboarding documented** — when a staff member leaves, their access leaves with them.
3. **Client owns everything** — their Google accounts, their data, their admin keys.

These operationalise the [[NotebookLM Trust Decision]] and keep the workshop clear of [[Australian Privacy Reforms 2025-26]] exposure (business-only scope avoids APP 8 health-data issues). Built on [[NotebookLM]].

## Related
[[sources/NotebookLM Workshop One-Pager]] · [[AI Knowledge-Ops Day]] · [[NotebookLM]] · [[Australian Privacy Reforms 2025-26]] · [[NotebookLM Trust Decision]]

## Infrastructure-layer counterpart

These guardrails govern knowledge systems; their infrastructure equivalents are in [[sources/Solo Founder Architecture]] (tool poisoning, unverified task propagation) and [[sources/SME Automation Strategy Research Plan]] (dual-LLM sandbox, ephemeral per-execution OAuth, deterministic circuit breaker).

