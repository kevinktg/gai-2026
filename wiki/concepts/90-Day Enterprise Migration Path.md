---
type: concept
title: "90-Day Enterprise Migration Path"
created: 2026-07-20
updated: 2026-07-20
tags: [concept, onboarding, delivery, governance, good-ai]
status: seed
---

# 90-Day Enterprise Migration Path

[[Good AI]]'s staged plan for moving a signed enterprise client from isolated, monolithic model use to an integrated multi-agent operational architecture. Three 30-day arcs, each with a governance gate.

| Arc | Days | Focus | Key deliverables |
|-----|------|-------|------------------|
| Visibility & Risk ID | 1–30 | Know what you have and what's exposed | Data audit, PII/IP exposure map, baseline latency |
| Governance Alignment | 31–60 | Make it safe before scaling | Sensitivity labels, DLP policies, secure ELT |
| Operationalization | 61–90 | Put it into production under oversight | Gated-write with HITL, executive ROI dashboard, AI governance statement |

## Why the order matters

Risk mapping precedes governance precedes operation — you cannot label-and-policy data you have not audited, and you must not gate-write into production before either. The sequence is the safeguard against the common enterprise failure of scaling an ungoverned pilot.

The security controls threaded through it — Zero-Trust Knowledge Base, Least-Privilege Binding via MCP, [[Metacognitive Friction]], HITL gates — are the client-facing form of the "Fragile Bridge" mitigations in [[SME Agentic Automation Architecture]]. The day-90 **AI governance statement** is where [[ISO 42001]] posture becomes a client-visible artifact.

## Source

- [[Client Onboarding AI Roadmap]] — the onboarding document defining this path
