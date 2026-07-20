---
type: concept
title: "Layered Stack Architecture"
created: 2026-07-20
updated: 2026-07-20
tags: [concept, architecture, low-code, orchestration, rag]
status: seed
---

# Layered Stack Architecture

The principle that low-code AI platforms are **layers to compose, not alternatives to choose between**. Each occupies a distinct architectural function; forcing one outside its native layer produces [[Platform Mismatch]] and technical debt.

## The four layers

- **Data ingestion** — [[Simplescraper]]: unstructured web → structured JSON.
- **Orchestration** — [[n8n]]: event-driven "when X, do Y then Z" across 400+ integrations.
- **RAG prototyping** — [[Langflow]]: visual canvas for building/testing retrieval pipelines.
- **Agentic backend** — [[Dify]]: LLM-first production hosting of RAG + agents behind an API.

Recommended production core: **n8n (orchestration) + Dify (reasoning)**, with Simplescraper for ingress and Langflow as an R&D layer.

## Why it matters here

It is the general form of the specific stack [[Good AI]] already runs. [[SME Agentic Automation Architecture]] is a layered stack (Next.js → [[n8n]] → Gemini → MCP → GWS CLI → Supabase): orchestration and reasoning are separated for exactly the reason this concept states. The report's independent arrival at the same separation is corroboration, not novelty — and its "MCP as USB-C of integration" framing is the same substrate [[Local-First Protocol]] is built on.

## Source

- [[AI Workflow Platform Analysis]] — the report that names and argues this pattern
