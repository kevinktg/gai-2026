---
type: concept
title: "Platform Mismatch"
created: 2026-07-20
updated: 2026-07-20
tags: [concept, architecture, anti-pattern, low-code]
status: seed
---

# Platform Mismatch

The dominant failure mode in AI-workflow projects: **using a platform outside its native layer** — forcing an orchestrator to be an agent framework, or an LLM-app platform to be a general integration bus. The result is friction, reconstructed primitives, and accumulated technical debt.

## The canonical examples

- Using [[n8n]] as an agent-development framework — its workflow-first abstraction lacks native prompt versioning, RAG retrieval, and conversation memory.
- Using [[Dify]] for general business-process automation — forcing teams to rebuild orchestration patterns n8n provides out of the box with 400+ integrations.

## The fix

Compose layers per [[Layered Stack Architecture]] rather than stretching one tool. Each platform does what its mental model makes natural; API contracts connect them. This is the vendor-tooling statement of the same design instinct behind [[SME Agentic Automation Architecture]]'s separation of orchestration ([[n8n]]) from reasoning (Gemini) — the boundary exists because the mental models genuinely differ.

## Source

- [[AI Workflow Platform Analysis]] — where the anti-pattern is named
