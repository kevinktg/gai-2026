---
title: Ingest Queue — Drive batch 2026-06-08
type: index
tags: [ingest-queue, sources, drive-batch]
sources: ["[[sources/[purpose]]]]", "[[sources/[[claude]]]"]
last_updated: 2026-06-08
---

# Ingest Queue — Drive batch (2026-06-08)

11 .docx landed at the vault root from a Google Drive export (`drive-download-20260608T080813Z-3-001.zip`). One ingested; ten queued below, prioritised by relevance to current threads. Two-step CoT each (analysis → generation). Say *"ingest the next one"* / *"ingest the SME ones"* / *"ingest all"* and I'll work down the list.

> "Claude Code is in there too" (per Kev) — most likely inside **AI Memory and Context Update** and/or **Solo Founder Architecture: Local-First Protocol**. Flagged ⌨️ below.

## ✅ Done

- [x] **Voice Agent Architecture Deep Dive** (2026-06-06) → [[voice-agent-architecture-deep-dive]] + updated [[wiki/entities/trillet-ai]]. Resolved the ElevenLabs-vs-Trillet question.

## P1 — on-thesis / live threads

- [x] **SME Automation Strategy Research Plan** (05-20) → [[sme-automation-strategy-research-plan]] + [[wiki/concepts/sme-agentic-automation-architecture]]. The delivery blueprint (n8n+Gemini+MCP+gws-cli+Next.js); gives gws-cli its GTM; leans bespoke on the offer-model question.
- [ ] **SME Automation Diagnostic Question Generation** (05-21) — discovery question bank; feeds [[wiki/frameworks/business-process-discovery]] + the voice-agent intake. Directly sellable.
- [ ] ⌨️ **AI Memory and Context Update** (05-14) — memory/context architecture; likely contains Claude Code + agentmemory-relevant material. Pairs with the `memory/` layer + the Railway agentmemory work.
- [ ] ⌨️ **Solo Founder Architecture: Local-First Protocol** (06-02, recent) — how Kev operates solo; likely Claude Code / local-first agent setup. Pairs with [[wiki/queries/2026-05-28-cognitive-architecture-adhd-pattern]].

## P2 — methodology / IP

- [ ] **AI Architect Workflow Mapping & Automation** (05-11) — feeds the "recommended workflows" thread + n8n delivery patterns.
- [ ] **AI Solutions Architect Workflow Explained** (05-14, small/39KB) — methodology; quick ingest.
- [ ] **Deep Research Prompt & Recursive Learning** (05-20) — KTG IP; recursive-learning method (ties to OMNICLAUDE + the recursive-research CSV already at root).
- [ ] **The 2026 AI Deployment Toolscape — Strategic Summary for Enterprise Architects** (05-17) — market/tooling landscape; competitive context.

## P3 — personal / cognitive canon

- [ ] **ADHD Executive Function Copilot Research** (05-14) — extends [[user-adhd-parallel-projects]] canon; how the copilot should support Kev.
- [ ] **Palantir, Neurodiversity, and ADHD** (05-30) — cognitive-architecture / positioning lineage.

## From INBOX (organised 2026-06-08) — newly surfaced, queued

Genuinely new docs found in INBOX and filed into `sources/`:

- [x] ✅ **Good AI Australia Market Strategy Refinement** → [[goodai-market-strategy-refinement-2026-06-03]] + [[wiki/concepts/three-tier-trust-framework]]. PRIS validated 10/10; trust tiers spec'd; real margins (Trillet 46/68% vs Vapi loses); Advisync=$497 correction; trades-first; ServiceM8 engine; <600ms local routing; **LCF grant suite $9,998→$4,999**; 12-mo roadmap. Updated [[wiki/pricing-model]] + [[wiki/concepts/pris-act-scope-correction]].
- [ ] ⌨️ **OMNICLAUDE-antihandball** (`sources/doctrine/`) — Kev's context-rebuild / anti-handball doctrine (L1–L4 layers). Foundational to how this agent should operate.
- [ ] ⌨️ **claude-app-finish-work** + **project-instructions** (`sources/doctrine/`) — the operating spec ("ship complete, don't handball the last 20%", PAC2026/LEGIO/STRAWHATS). These encode Kev's collaborator contract.
- [ ] **AI Strategy Blueprint Validation & Elaboration** (`sources/strategy/`) — Agentic Enterprise / G.U.A.R.D.I.A.N.S. persistence framework + Digital Health Check / Traffic-Light Report onboarding.
- [ ] **GoodAI Operational Runbook** (`sources/operations/`) — solo-operator manual (v1.0, **2026-03-22 → LEGACY** per the recency rule; ingest as historical lineage only, the wiki ops cluster supersedes it).
- [ ] **AI Integration: Uncovering Client Readiness** (`sources/research/`) — socio-technical adoption / capability-overhang; client-readiness diagnostic.
- [ ] **Grant Research and Automation Strategy** (`sources/strategy/`) — 5 WA state funding programs (June 2026) + DIY compliance-tracking architecture.

## Notes

- **Locations updated 2026-06-08:** raw files are no longer at the vault root — all live under `sources/<category>/`. The duplicate `sources/drive-2026-06-08/` copies were renamed `ZDUP-*` into `sources/_archive/inbox-duplicates/` to avoid basename collisions.
- Several docs are ~3MB due to embedded images; text content is modest. Ingest pulls text, not images.
