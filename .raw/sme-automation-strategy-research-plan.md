---
title: SME Automation Strategy Research Plan
type: source-summary
tags: [source, architecture, n8n, mcp, gws-cli, gemini, security, sme, delivery]
sources: ["[[sources/[sme-automation-strategy-research-plan-docx]]]]", "[[concepts/sme-agentic-automation-architecture]]", "[[sources/gws-cli]]", "[[sources/n8n-workflows]]", "[[concepts/automations-over-ai]]", "[[sources/ai-talent-deficit-australia]]]"]
last_updated: 2026-06-08
---

# SME Automation Strategy Research Plan

**Raw:** `SME Automation Strategy Research Plan.docx` (2026-05-20) · ingested 2026-06-08.
**What it is:** the technical blueprint for an SME agentic-automation delivery system — orchestration + abstraction architecture, economics, security audit, and a 30-day MVP roadmap. This is, in effect, **how Good AI actually builds and delivers** behind the voice-agent front door. Full reusable pattern extracted to [[wiki/concepts/sme-agentic-automation-architecture]].

## Why it matters

- **Validates the delivery stack** and ties three internal assets together: [[wiki/projects/gws-cli|gws-cli]] (the execution layer — the doc calls `@googleworkspace/cli` / `gws drive search`), [[wiki/projects/n8n-workflows|n8n]] (orchestration), and [[wiki/projects/fastmcp-server|MCP]] (the LLM↔GWS bridge). **gws-cli finally has a clear GTM: it's the secure local-execution layer of the delivery architecture.**
- **Offer-model evidence:** the recommended UX is a *custom React/Next.js portal hiding n8n* — "speak it / click one button, we did the rest." That aligns with the **live site's bespoke "speak-it-we-build-it" model**, NOT the 7-tier voice-subscription. Adds weight to the bespoke direction in the [[wiki/comms/pre-launch-comms-plan|offer-model question]]. [NEEDS KEV: confirm — is the productised offer the *bespoke automation build* (this doc + the site), with the voice agent as the intake, rather than tiered voice subs?]

## Local economics (WA 2026 — cited, comms ammunition)

- WA "Job Vacancy Crunch Rate" ~10% (outpaces national); Perth CPI ~4.9%; admin assistant base $27.46/hr → fully-burdened **>$70k/yr (~$40/hr true cost)**.
- Regulatory load rising: **July 2026 Payday Super**, SMS Sender ID registration, Essential Eight cyber expectations.
- **Cost asymmetry:** a 15-page tender (50k in / 3k out tokens) ≈ **$0.05–0.15 API** vs **$160–240** human (4–6 hrs). Deployments see **30–60% opex reduction, 15–20 hrs/wk saved**, payback 6–12 mo, **Y1 ROI >300%**. (Consistent with the hire-vs-automate numbers in [[wiki/concepts/automations-over-ai]].)

## Architecture (one line)

Next.js portal → middleware (JSON sanitise, HTTP 202) → **n8n** webhook (async, `session_id`) → **Gemini 3.1 Pro** (1M context) → **MCP** (stdio/SSE) → **GWS CLI** (`gws drive search`, `gws docs create`) → **Supabase** state → UI polls. Long tasks use the **Async Portal / "Teleport"** pattern (Wait node + `resume_url`) for HITL approvals. See concept page for the full lifecycle.

## Security — the "Fragile Bridge" audit (3 failure modes + fixes)

1. **CLI/headless brittleness** (raw stack traces parsed as data → hallucinated success or infinite retry) → JSON-schema validation node + **deterministic circuit breaker**; LLM forbidden from unbounded self-remediation.
2. **Indirect prompt injection** (malicious hidden text in an uploaded PDF) → **Dual-LLM defense**: unprivileged sandbox LLM extracts/sanitises (no MCP/CLI access) → privileged agent receives only `<<<SANITIZED_DATA>>>`, forbidden to execute it.
3. **Multi-tenant OAuth** (n8n's credential store is a single point of catastrophic failure; npm supply-chain attacks exfiltrate tokens) → **never store tokens in n8n**; external secrets manager (AWS Secrets Manager / Vault), **ephemeral per-execution tokens**, purged after use.

## Governance — Invisible Prompt Framework

Strict system/user separation; user input wrapped in `<<<USER_INPUT_START>>>…<<<END>>>`, treated as inert string. UI exposes only constrained inputs (dropdowns, date pickers, uploaders). **Hidden personas per button:** Senior Financial Auditor (temp 0.0, Xero schema, flags anomalies not auto-corrects), Safety & Compliance Officer (WA WHS Act 2020, requests missing fields not hallucinated), Executive Assistant / Tender Specialist (queries prior tenders via MCP, WA-local emphasis).

## Roadmap

30-day MVP: Days 1–7 infra + ephemeral-OAuth security; Days 8–15 workflow logic + MCP/GWS CLI; (remainder cut off in this extract — re-read source for Days 16–30). Recommends a **custom Next.js frontend over white-label builders** (Taskade Genesis / Insighto / Exei) because those can't do secure ephemeral OAuth or local MCP execution.

## Review flags

- [NEEDS KEV: Gemini 3.1 Pro is named as the reasoning engine here, but the voice stack uses Gemini-in-Vertex via Trillet. Confirm the delivery-side model choice (Gemini 3.1 Pro direct vs Vertex) for cost + data-residency consistency.]
- [NEEDS KEV: offer-model confirmation — see above.]
