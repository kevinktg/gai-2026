---
type: concept
title: SME Agentic Automation Architecture
created: 2026-07-06
updated: 2026-07-06
tags: [architecture, n8n, mcp, gws-cli, gemini, security, delivery, concept]
status: active
sources: ["[[sources/SME Automation Strategy Research Plan]]"]
---

# SME Agentic Automation Architecture

The technical delivery architecture for [[Good AI]]'s SME automation builds. Describes how the company actually builds and delivers behind the voice-agent front door.

## Architecture (full stack)

```
Client portal (Next.js)
  → Middleware (JSON sanitise, HTTP 202, session_id)
  → n8n webhook (async orchestration)
  → Gemini 3.1 Pro (1M context window)
  → MCP (stdio/SSE — LLM↔GWS bridge)
  → GWS CLI (gws drive search, gws docs create)
  → Supabase (state/persistence)
  → UI polling (real-time status updates)
```

Long tasks use the **Async Portal / "Teleport" pattern**: n8n Wait node + `resume_url` → human-in-the-loop approvals without blocking.

## Security — "Fragile Bridge" Audit

Three failure modes and their mitigations:

### 1. CLI/headless brittleness
**Risk:** raw stack traces parsed as data → hallucinated success or infinite retry loop.
**Fix:** JSON-schema validation node + **deterministic circuit breaker**. LLM is forbidden from unbounded self-remediation.

### 2. Indirect prompt injection
**Risk:** malicious hidden text in an uploaded PDF poisons the agent.
**Fix:** **Dual-LLM defense**:
- Unprivileged sandbox LLM: extracts/sanitises content (no MCP/CLI access)
- Privileged agent: receives only `<<<SANITIZED_DATA>>>`, forbidden to execute it

### 3. Multi-tenant OAuth
**Risk:** n8n's credential store is a single point of catastrophic failure; npm supply-chain attacks can exfiltrate stored tokens.
**Fix:** **Never store tokens in n8n**. Use external secrets manager (AWS Secrets Manager / HashiCorp Vault). Issue **ephemeral per-execution tokens**, purged after each run.

## Governance — Invisible Prompt Framework

- Strict system/user separation
- User input wrapped: `<<<USER_INPUT_START>>>…<<<END>>>` — treated as inert string, never executed
- UI exposes only constrained inputs (dropdowns, date pickers, file uploaders)

**Hidden personas per button** (examples):
| Button | Persona | Constraints |
|---|---|---|
| Financial audit | Senior Financial Auditor | temp 0.0, Xero schema, flags anomalies |
| Safety review | Safety & Compliance Officer | WA WHS Act 2020, requests missing fields |
| Tender drafting | Executive Assistant / Tender Specialist | queries prior tenders via MCP, WA-local emphasis |

## WA Economics

| Metric | Human | AI |
|---|---|---|
| 15-page tender processing | $160–240 (4–6 hrs) | $0.05–0.15 API |
| Opex reduction | — | 30–60% |
| Hours saved/week | — | 15–20 hrs |
| Payback period | — | 6–12 months |
| Y1 ROI | — | **>300%** |

Admin assistant fully-burdened cost: **$70k+/yr** (~$40/hr true cost). Regulatory load rising: July 2026 Payday Super, SMS Sender ID, Essential Eight.

## Platform choice rationale

**Custom Next.js frontend** over white-label builders (Taskade Genesis, Insighto, Exei) because white-label cannot do:
- Secure ephemeral OAuth
- Local MCP execution

## Offer-model implication

The recommended UX ("speak it / click one button, we did the rest") aligns with the **bespoke automation build** model, not the 7-tier voice-subscription. Voice agent = intake; the build is the product.

[NEEDS KEV: confirm offer-model — bespoke automation build with voice intake vs tiered voice subs?]

## 30-day MVP roadmap

- Days 1–7: infra + ephemeral-OAuth security layer
- Days 8–15: workflow logic + MCP/GWS CLI integration
- Days 16–30: [NEEDS KEV: re-read source for full roadmap]

## Connections

- [[Voice Operating Layer]] — voice = intake channel; this architecture = the backend delivery
- [[Local-First Protocol]] — security and MCP doctrine alignment
- [[Discovery Framework]] — 5-day diagnostic that precedes a build engagement
- [[sources/SME Automation Strategy Research Plan]] — source document
- [[Good AI Market Strategy Refinement]] — confirms ServiceM8 n8n integration for trades vertical

## Doctrinal basis

The security posture in this architecture descends from [[sources/Solo Founder Architecture]] — local-first MCP execution and the NSA Nov-2024 threat model (tool poisoning, unverified task propagation, the 'Fragile Bridge'). [[sources/SME Automation Strategy Research Plan]] is where that threat model becomes three concrete failure modes with fixes.

## Client-facing form + independent corroboration

- [[Client Onboarding AI Roadmap]] is the client-facing statement of this same architecture — its [[Metacognitive Friction]] (depth-4 cap) is the client-visible form of the deterministic circuit breaker above, and its [[90-Day Enterprise Migration Path]] operationalises the governance posture.
- [[AI Workflow Platform Analysis]] independently validates the design: it names [[n8n]] as the default orchestration layer and repeats the exact "never trust n8n's credential store" warning — the [[Layered Stack Architecture]] (orchestration ≠ reasoning) that this stack already embodies, and whose inverse is [[Platform Mismatch]].

