---
type: source-summary
title: "Kismet 3CX Google Workspace Research"
created: 2026-07-16
updated: 2026-07-16
tags: [source, kismet, integration, telephony, google-workspace]
status: active
source_file: kismet-finance-3cx-perplexity-research.md
---

# Kismet 3CX Google Workspace Research

Perplexity-AI technical research + validation audit (May 2026) of the Google Workspace integration on the [[3CX]] v20 PBX for [[Kismet Finance Group]]. Underpins the compiled, production-ready 3CX integration runbook.

## Key facts
- Corrects the legacy `integrations.3cx.com` OAuth wizard flow (a known community trap).
- Details the manual **Domain-wide Delegation (DWD)** client-ID registration required to prevent silent contact-sync failure.
- Feeds the Google Workspace API CLI project (`gws-cli`).

## Open gaps
[NEEDS USER: confirm KFG's live 3CX PBX is V20 U5+.]
[NEEDS USER: audit KFG Google Admin Console — DWD authorized with all four scopes?]

## Related
- [[Kismet]] · [[Kismet Finance Group]] · [[3CX]] · [[Notion]]
