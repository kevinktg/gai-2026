---
type: concept
title: Local-First Protocol
status: active
created: 2026-07-06
updated: 2026-07-06
tags: [concept, infrastructure, mcp, local-first, security, doctrine]
---

# Local-First Protocol

[[Kevin Tan]]'s personal operating doctrine for solo-founder AI infrastructure. Runs agent tooling (MCP servers, memory, shell access) locally on desktop rather than cloud-hosted, inverting the typical CapEx-vs-OpEx equation.

## Core argument

**CapEx-vs-OpEx inversion:** Cloud-hosted MCP surfaces (remote servers, SaaS-backed tools) accrue recurring OpEx and add network hops. Local-first is CapEx-heavy at setup but near-zero marginal cost to run, with better latency and full data sovereignty.

**For a solo operator this matters more:** No team buffer, no security team. Every ambient tool call that goes wrong hits Kev directly.

## MCP stack (local)

- **File system** — direct read/write to `03/`, wiki vault, project files
- **Shell** — Bash execution in sandboxed workspace
- **Browser** — Claude-in-Chrome extension for web tasks
- **Memory** — agentmemory (local db) + Obsidian wiki
- **Scheduling** — Claude scheduled tasks
- **Desktop control** — computer-use MCP for native apps

These compose into an autonomous operator loop that can run unattended (scheduled tasks) or interactively.

## NSA threat model (Nov-2024 ACE advisory)

The "Fragile Bridge" stress test: what breaks when a solo principal grants ambient authority to an agent over a local machine?

Key risks per NSA:
- **CWE-77/78** — command injection via tool arguments
- **CWE-94/95** — code injection through interpreted inputs
- **Tool poisoning** — malicious MCP server returning adversarial tool definitions
- **Unverified task propagation** — sub-agents spawned without explicit principal sign-off

**Mitigations in this protocol:**
- Human-in-the-loop gates for privileged actions (file delete, money movement, external API writes)
- Sandboxed bash (no persistent root access)
- Tool schema review before invoking unfamiliar MCP servers
- Session isolation for parallel agents (no shared mutable state)

## Relevance to Good AI

This is internal doctrine, not a client offer. But it informs:
- How Good AI builds client voice agents (local Trillet routing where possible)
- Agent architecture recommendations in [[Build Offers]]
- The "solo operator" reliability posture Kev demonstrates to SME clients

## Sources

- [[Solo Founder Architecture]] — source summary

## Applied in delivery

[[sources/SME Automation Strategy Research Plan]] operationalises this doctrine: local MCP execution via GWS CLI rather than cloud-broker access, ephemeral per-execution OAuth tokens purged after use, and a dual-LLM sandbox so untrusted document content never reaches a privileged agent. Its rejection of white-label builders (Taskade Genesis, Insighto, Exei) is a local-first argument — those platforms cannot do secure ephemeral OAuth or local execution.

The bounded-authority half of the doctrine surfaces client-side as [[Metacognitive Friction]] in [[Client Onboarding AI Roadmap]]. And [[AI Workflow Platform Analysis]] frames MCP as the "USB-C of AI integration" — the same integration substrate this protocol runs on, now an industry-standard rather than a bespoke choice.

