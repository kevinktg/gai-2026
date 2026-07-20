---
type: source-summary
title: "Solo Founder Architecture"
created: 2026-07-06
updated: 2026-07-20
tags: [source, infrastructure, mcp, local-first, security, internal, good-ai]
status: ingested
source_file: .raw/solo-founder-local-first-architecture.md
source_of_record: "Solo-Founder Architecture — Local-First Protocol (~2,482 words), 2026-06-26"
---

# Solo Founder Architecture

Technical doctrine for running [[Good AI]] as a one-person operation on local-first infrastructure. **Internal, not client-facing.** Full pattern: [[Local-First Protocol]].

> [!gap] This raw file is a pointer, not the document
> `.raw/solo-founder-local-first-architecture.md` is a **738-byte pre-distilled summary** of an original ~2,482-word doctrine, produced by a prior Gemini agent session (per the note in `03\.raw\.manifest.json`). What follows is what that summary carries. The full text is not in the vault. `[NEEDS KEV: locate the original if the NSA threat-model detail is wanted.]`

## What it covers

- **Local-first MCP architecture** and the **CapEx-vs-OpEx inversion** — the economic argument for owning execution infrastructure rather than renting per-seat SaaS, which is what makes a solo operator's cost base defensible against agency overheads.
- **MCP capabilities** as the integration substrate.
- **The NSA November 2024 threat model** — arbitrary code execution and CWE-77/78/94/95, **tool poisoning**, and **unverified task propagation**, stress-tested as the "Fragile Bridge."

## Why it matters

The **Fragile Bridge** framing recurs as the security spine of [[sources/SME Automation Strategy Research Plan]], where the three named failure modes (CLI brittleness, indirect prompt injection, multi-tenant OAuth) are that threat model applied to a delivery stack. Tool poisoning and unverified task propagation are the abstract statements of what the dual-LLM sandbox and ephemeral per-execution tokens exist to prevent.

This is also the doctrinal basis for rejecting white-label builders: they cannot do local MCP execution or secure ephemeral OAuth, so they fail the local-first test on infrastructure grounds rather than preference.

Commercially, the CapEx-vs-OpEx inversion is the internal mirror of the client-facing argument in [[hire-vs-automate-economics]] and [[Capital Expenditure Trap]] — Good AI runs the same economics it sells.

## Related

[[Local-First Protocol]] · [[SME Agentic Automation Architecture]] · [[sources/SME Automation Strategy Research Plan]] · [[Capital Expenditure Trap]] · [[hire-vs-automate-economics]] · [[Knowledge System Guardrails]] · [[n8n]] · [[ISO 42001]] · [[Good AI]] · [[Kevin Tan]]
