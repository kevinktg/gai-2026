---
type: concept
title: "Metacognitive Friction"
created: 2026-07-20
updated: 2026-07-20
tags: [concept, security, agent-design, good-ai]
status: seed
---

# Metacognitive Friction

A deliberate **depth cap on autonomous tool-calling** (max depth 4) that prevents hallucination cascades — the failure where an agent, having produced a wrong intermediate result, keeps calling tools to "fix" it and compounds the error into a runaway loop.

## The mechanism

By bounding how deep an agent may recurse through tool calls before returning to a human or a deterministic check, the system forces a halt before a small error becomes a large one. It is friction applied *on purpose*, at the point where unbounded autonomy turns dangerous.

## Where it fits

This is a client-facing security control in the [[90-Day Enterprise Migration Path]], and it is conceptually the same safeguard as the **deterministic circuit breaker** in [[SME Agentic Automation Architecture]]'s "Fragile Bridge" audit — where the LLM is explicitly *forbidden from unbounded self-remediation* after a CLI/headless failure. Both encode the same doctrine from [[Local-First Protocol]]: ambient agent authority must be bounded, because a solo operator absorbs every runaway directly.

## Source

- [[Client Onboarding AI Roadmap]] — where the depth-4 cap is specified
