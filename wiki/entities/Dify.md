---
type: entity
title: "Dify"
created: 2026-07-20
updated: 2026-07-20
tags: [entity, product, llmops, rag, agent, stack]
status: active
---

# Dify

An open-source **LLM application development + operations (LLMOps) platform** — Backend-as-a-Service plus RAG, agent framework, and prompt IDE. The "agentic backend" layer in [[Layered Stack Architecture]]: LLM-first, built to deploy AI applications at scale.

## Profile (per source)

- **Scale:** 131,000+ GitHub stars (51st most-starred project), ~1.4M deployments, 280+ enterprises (Maersk, Novartis, Anker). Apache-2.0 licensed, full-featured self-hosted Community Edition.
- **Capabilities:** Prompt IDE, end-to-end RAG pipeline, ReAct/function-call agent framework (50+ tools), LLMOps tracing/cost-tracking, 100+ LLM providers, Human Input node for HITL, Agentic RAG.
- **Funding:** $30M Series Pre-A at $180M valuation (Mar 2026).
- **Deploy:** Docker Compose (PostgreSQL + Redis + Weaviate + Nginx); ~4 CPU / 6–8GB RAM; SOC 2 Type 2 + ISO 27001 (enterprise). Cloud from $59/mo.
- **Weakness:** Integration Power (~5.5/10) — deliberately LLM-centric, not general business-app connectivity, which is exactly why the n8n + Dify pairing works.

## Relevance to Good AI

Candidate **agent/RAG backend** behind [[n8n]] orchestration — the production complement to n8n in the report's recommended core stack. Not yet part of [[Good AI]]'s documented delivery stack (which uses Gemini + GWS CLI), so this is an evaluated option, not a committed vendor.

## Related
- [[AI Workflow Platform Analysis]] · [[Layered Stack Architecture]] · [[Platform Mismatch]] · [[n8n]] · [[Langflow]] · [[Simplescraper]]
