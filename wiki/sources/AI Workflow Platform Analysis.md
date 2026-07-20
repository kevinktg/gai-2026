---
type: source-summary
title: "AI Workflow Platform Analysis"
created: 2026-07-20
updated: 2026-07-20
tags: [source, research, low-code, orchestration, rag, market, good-ai]
status: ingested
source_file: .raw/ai_workflow_research_report.md
source_of_record: "AI Workflow Platform Selection: Simplescraper, n8n, Langflow, Dify — research report, 2026-07-16"
---

# AI Workflow Platform Analysis

A July-2026 research report comparing four low-code AI platforms — [[Simplescraper]], [[n8n]], [[Langflow]], [[Dify]] — and concluding they are **not competitors but layers to compose**. For [[Good AI]] this is directly load-bearing: it independently validates the delivery stack already documented in [[SME Agentic Automation Architecture]] and supplies the market context behind [[Automation Arbitrage]].

## The central claim: compose, don't choose

The report's thesis is [[Layered Stack Architecture]]: each platform occupies a distinct layer, and treating them as interchangeable alternatives produces the dominant failure mode — [[Platform Mismatch]].

| Layer | Platform | Mental model | Question it answers |
|-------|----------|--------------|--------------------|
| Data ingestion | [[Simplescraper]] | Data-extractive | "What data is on this page?" |
| Orchestration | [[n8n]] | Event-driven | "When X happens, do Y then Z" |
| RAG prototyping | [[Langflow]] | Agent canvas (research) | "How do I build/test this pipeline?" |
| Agentic backend | [[Dify]] | LLM-first (production) | "How do I deploy this AI app at scale?" |

Recommended production core: **[[n8n]] + [[Dify]]** — n8n triggers and routes across 400+ integrations; Dify hosts RAG + agent reasoning behind an API. [[Simplescraper]] adds web-data ingress; [[Langflow]] is the R&D/prototyping canvas, not a production host. Overall confidence stated at 0.90.

## Why it matters to Good AI

- **It confirms the n8n choice.** [[SME Agentic Automation Architecture]] already puts [[n8n]] as the orchestration spine (Next.js → n8n → Gemini → MCP → GWS CLI → Supabase). This report's independent verdict — n8n as the default orchestration layer, a $2.5B Series-C category — corroborates that architecture rather than contradicting it.
- **Market sizing wedge.** Low-code AI market $13.36B (2025) at 33.1% CAGR → $55.7B by 2030; AI-agents segment 46.3% CAGR; Gartner: 70% of new apps low-code by 2026. This is the macro backdrop to [[Good AI Market Analysis Apr2026]]'s Perth-SME thesis — the tooling wave Good AI sells into.
- **Security corroboration.** The report independently names the exact risk [[SME Agentic Automation Architecture]] fixes: **never trust n8n's credential store** as a single point of failure. MCP is framed as the "USB-C of AI integration" — the same substrate [[Local-First Protocol]] runs on.

## Editorial notes

- **Scope boundary.** This is *tooling* research, not a Good AI positioning doc — Good AI's delivery uses Gemini + GWS CLI + Supabase alongside n8n, which this vendor-comparison does not cover. Read it as a validated map of the orchestration/RAG layer, not the whole stack.
- Figures (market sizes, funding, benchmarks) are source-stated from third-party research (Technavio, Fortune Business Insights, PitchBook) — carry the secondary-attribution flag before any client-facing reuse.

## Related

[[Layered Stack Architecture]] · [[Platform Mismatch]] · [[n8n]] · [[Dify]] · [[Langflow]] · [[Simplescraper]] · [[SME Agentic Automation Architecture]] · [[Local-First Protocol]] · [[Good AI Market Analysis Apr2026]] · [[Good AI]]
