---
type: source-summary
title: "SME Automation Strategy Research Plan"
created: 2026-07-06
updated: 2026-07-20
tags: [source, architecture, n8n, mcp, security, sme, delivery, good-ai]
status: ingested
source_file: .raw/sme-automation-strategy-research-plan.md
source_of_record: "SME Automation Strategy Research Plan.docx (2026-05-20), ingested 2026-06-08"
---

# SME Automation Strategy Research Plan

The technical blueprint for [[Good AI]]'s SME agentic-automation delivery system: orchestration architecture, unit economics, a security audit, and a 30-day MVP roadmap. **This is how Good AI actually builds and delivers behind the voice-agent front door.** Reusable pattern extracted to [[SME Agentic Automation Architecture]].

## Architecture

```
Next.js portal → middleware (JSON sanitise, HTTP 202) → n8n webhook (async, session_id)
  → Gemini 3.1 Pro (1M context) → MCP (stdio/SSE) → GWS CLI (gws drive search, gws docs create)
  → Supabase state → UI polls
```

Long-running tasks use the **Async Portal / "Teleport"** pattern — an n8n Wait node plus `resume_url` — to hold human-in-the-loop approvals without blocking. See [[SME Agentic Automation Architecture]] for the full lifecycle.

## Local economics — WA 2026 (comms ammunition)

Recorded as source states:

- WA "Job Vacancy Crunch Rate" ~10%, outpacing national. Perth CPI ~4.9%.
- Admin assistant base $27.46/hr → fully burdened **>$70k/yr (~$40/hr true cost)**.
- Rising regulatory load: **July 2026 Payday Super**, SMS Sender ID registration, Essential Eight expectations.
- **Cost asymmetry:** a 15-page tender (50k in / 3k out tokens) ≈ **$0.05-0.15 in API** vs **$160-240** human (4-6 hrs).
- Deployment outcomes claimed: 30-60% opex reduction, 15-20 hrs/week saved, payback 6-12 months, **Y1 ROI >300%**.

Consistent with [[hire-vs-automate-economics]] and [[perth-sme-ai-market-sizing]]. This is the numerical spine of the [[Capability-Constraint Marketing Gap]] argument.

## Security — the "Fragile Bridge" audit

Three failure modes with prescribed fixes. This is the most transferable section in the document, and it is [[Knowledge System Guardrails]] applied at the infrastructure layer.

1. **CLI/headless brittleness** — raw stack traces get parsed as data, producing hallucinated success or infinite retry. Fix: JSON-schema validation node plus a **deterministic circuit breaker**; the LLM is forbidden unbounded self-remediation. (Same structural move as the circuit-breaker in [[sources/SMB AI Opportunity Audit Skill]] — stop the machine rather than let it improvise.)
2. **Indirect prompt injection** — malicious hidden text inside an uploaded PDF. Fix: **dual-LLM defense**. An unprivileged sandbox LLM with no MCP or CLI access extracts and sanitises; the privileged agent receives only `<<<SANITIZED_DATA>>>` and is forbidden to execute it.
3. **Multi-tenant OAuth** — n8n's credential store is a single point of catastrophic failure, and npm supply-chain attacks exfiltrate tokens. Fix: **never store tokens in n8n**; use an external secrets manager, issue **ephemeral per-execution tokens**, purge after use.

## Governance — the Invisible Prompt Framework

Strict system/user separation. User input is wrapped in `<<<USER_INPUT_START>>>…<<<END>>>` and treated as an inert string; the UI exposes only constrained inputs (dropdowns, date pickers, uploaders). Hidden personas sit behind each button:

- **Senior Financial Auditor** — temp 0.0, Xero schema, *flags* anomalies rather than auto-correcting
- **Safety & Compliance Officer** — WA WHS Act 2020, *requests* missing fields rather than hallucinating them
- **Executive Assistant / Tender Specialist** — queries prior tenders via MCP, WA-local emphasis

Both italicised behaviours are [[Honest Partial Answer Protocol]] enforced at the persona layer: stop and ask rather than fill the gap. Related: [[XML Tag Authority]].

## Offer-model implication

The recommended UX is a **custom React/Next.js portal hiding n8n** — "speak it, click one button, we did the rest." That matches the live site's bespoke build model rather than a tiered voice subscription, and it is real evidence in the offer-direction question.

> [!gap] Open flags
> `[NEEDS KEV]` — is the productised offer the **bespoke automation build** (this doc + the site) with the voice agent as *intake*, rather than tiered voice subs? Bears directly on [[Voice Managed Tiers]] vs [[Build Offers]] weighting.
>
> `[NEEDS KEV]` — Gemini 3.1 Pro is named as the reasoning engine here, while the voice stack uses Gemini-in-Vertex via [[Trillet]] ([[sources/Voice Agent Architecture Deep Dive]]). Confirm the delivery-side model choice for cost and data-residency consistency.
>
> Roadmap days 16-30 are **cut off in this extract** — re-read the original `.docx` before treating the MVP plan as complete. `[TRUNC]`

Recommends a custom Next.js frontend over white-label builders (Taskade Genesis, Insighto, Exei) because those cannot do secure ephemeral OAuth or local MCP execution.

## Related

[[SME Agentic Automation Architecture]] · [[n8n]] · [[Local-First Protocol]] · [[Knowledge System Guardrails]] · [[Honest Partial Answer Protocol]] · [[XML Tag Authority]] · [[hire-vs-automate-economics]] · [[perth-sme-ai-market-sizing]] · [[Capability-Constraint Marketing Gap]] · [[Build Offers]] · [[Voice Managed Tiers]] · [[sources/Voice Agent Architecture Deep Dive]] · [[sources/SMB AI Opportunity Audit Skill]] · [[Australian AI Compliance Triad 2026]] · [[Good AI]] · [[Kevin Tan]]
