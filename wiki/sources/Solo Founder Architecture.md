---
type: source
title: Solo Founder Architecture — Local-First Protocol
status: active
created: 2026-07-06
updated: 2026-07-06
tags: [source, infrastructure, local-first, mcp, security, doctrine]
original_file: solo-founder-local-first-architecture.md
date_of_original: 2026-06-26
---

# Source: Solo Founder Architecture — Local-First Protocol

~2,482 words. Internal doctrine document — not client-facing. Technical architecture for how [[Kevin Tan]] operates as a solo founder with local-first AI tooling.

## What this covers

**Local-First MCP Architecture:** CapEx-vs-OpEx inversion argument for running MCP servers locally (desktop) rather than cloud-hosted. Reduces ongoing API surface and increases context control.

**MCP Capabilities:** Enumerates the tool categories available via Model Context Protocol — file system, shell, browser, memory, scheduling — and how they compose into an autonomous solo-operator stack.

**NSA Nov-2024 Threat Model (ACE):** References NSA advisory on Agentic Computer Execution risks: CWE-77/78/94/95 (command/code injection), tool poisoning, unverified task propagation. Frames these as the "Fragile Bridge" stress test — what breaks when an agent is given ambient authority over a local machine.

## Key concepts

- Local-first as a cost and security posture, not just a preference
- MCP as the composition layer (tools as functions, servers as capability bundles)
- Solo operator = principal + agent; no team buffer for runaway tool calls
- NSA threat model applied to single-person agentic setups

## Derived wiki pages

- [[Local-First Protocol]] — concept page

## Cross-references

- [[Kevin Tan]] — this is his personal operating doctrine
- [[Good AI]] — agent infrastructure choices flow from this
- [[goodai.au]] — voice site's backend architecture is downstream
