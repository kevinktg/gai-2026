---
type: entity
title: "Langflow"
created: 2026-07-20
updated: 2026-07-20
tags: [entity, product, rag, langchain, stack]
status: active
---

# Langflow

A **visual interface for building LangChain pipelines** without code. The "RAG experimentation" layer in [[Layered Stack Architecture]]: a research/prototyping canvas, not a production application host.

## Profile (per source)

- **Origin:** built by DataStax, now part of IBM via the DataStax acquisition (2025). MIT-licensed OSS.
- **Strength:** native support for 10+ vector databases (Astra DB, Pinecone, Weaviate, Chroma, pgvector) — the most flexible platform for experimenting with chunking/retrieval/prompt-template strategies visually. Langflow 1.8 (Mar 2026) added MCP client+server, knowledge bases, voice mode, GraphRAG.
- **Weakness:** documented **production-readiness gap** — OSS lacks built-in auth, billing guardrails, comprehensive observability; ~4 CPU / 6–8GB RAM. Cloud version is SOC 2 Type II. In Apr 2026 Langflow was removed from Astra DB and repositioned as OSS research tooling.

## Relevance to Good AI

The **R&D layer**: where a data-science-capable team prototypes RAG pipelines before deploying validated patterns into a production host like [[Dify]] or into code. For a solo operator, its role is optional — introduced only when there is dedicated RAG experimentation to do.

## Related
- [[AI Workflow Platform Analysis]] · [[Layered Stack Architecture]] · [[Dify]] · [[n8n]] · [[Simplescraper]]
