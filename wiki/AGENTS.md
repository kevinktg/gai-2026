---
type: meta
title: "AGENTS — Wiki Schema Authority"
status: active
created: 2026-07-05
updated: 2026-07-21
tags: [meta, agents, schema, authority]
---

# LLM Wiki — agent instructions (Good AI Australia canon)

Vault: **the folder containing this file** — currently at `Documents/03/wiki` (never hardcode the path, always resolve relative to this file). Flattened 2026-07-19: the knowledge layer lives directly in this folder (no nested `wiki/` subfolder). If you find a sibling folder that also looks like a vault, the real one is the one with `purpose.md` + `index.md`.
Mode: C (Business/Project) + monetization tracker
Purpose: Canonical knowledge base for Good AI Australia — company docs and monetization ideas, compiled into citable wiki state.
Owner: Kev (Kevin Tan)
Created: 2026-07-05

Applies to ALL agents working in this vault (Grok, Claude Code, Kimi, Codex, Cursor, Gemini, Jules, etc.). Root `../AGENTS.md` is vault-level multi-harness authority; this file is **wiki schema** authority. Claude-specific notes live in `CLAUDE.md` (this folder) and root `../CLAUDE.md` — thin adapters only.

## Read order on a cold start

1. `purpose.md`
2. This file
3. `hot.md` (recent context, ~500 words)
4. `index.md` (catalog)
5. `log.md` (top 5 entries)

## Structure

```
wiki/                   (vault root — knowledge layer lives HERE, flattened 2026-07-19)
├── .raw/               # immutable source documents — READ ONLY, never modify
│   ├── sources/        # company docs, idea dumps, transcripts
│   └── assets/         # images/binaries
├── index.md            # master catalog — update on every ingest
├── log.md              # append-only, new entries at TOP
├── hot.md              # ~500-word hot cache of recent context
├── overview.md         # executive summary of the whole wiki
├── company/            # canon: story, thesis, positioning, service catalog
├── monetization/       # ideas: raw → researched → validated → live, passive-rated
├── stakeholders/       # people, orgs, clients, partners
├── decisions/          # locked decisions with rationale + date
├── intel/              # market/competitor research (intel/lab/ = quarantine)
├── sources/            # one summary page per raw source
├── questions/          # filed answers to queries
├── tasks/              # gitask task files
├── meta/               # audits, lint reports, dashboards
├── canvases/           # dashboards (good-ai-overview, now-next-later, business-hq, main)
├── _templates/         # note templates per type
├── AGENTS.md           # this file — the schema
└── CLAUDE.md           # Claude-specific env only
```

## Conventions

- All notes use YAML frontmatter: type, status, created, updated, tags (minimum)
- Wikilinks use [[Note Name]] format: filenames are unique, no paths needed
- .raw/ contains source documents: never modify them
- wiki/index.md is the master catalog: update on every ingest
- wiki/log.md is append-only: never edit past entries; new entries go at the TOP
- Log entry format: `## [YYYY-MM-DD] <op> | <one-line title>` (grep-parseable)
- Monetization ideas carry `status: raw | researched | validated | live` and `passive: low | medium | high`
- Update wiki/hot.md after every ingest and at session end (overwrite completely, ≤500 words)
- Use templates in `_templates/` for new pages of a known type

## Hard rules (Kev's standing instructions — binding on every agent)

- Experiments never enter canon — quarantine in `wiki/intel/lab/`; authoritative pages only from PRD'd or researched material
- No new SKUs/services in canon without PRD or research evidence — agent inference doesn't create catalog
- Locked decisions stay locked — compiled docs name alternatives in one paragraph, no pros/cons theatre
- Default compile/output length 1–2 pages; "MAX mode" depth only when Kev says so
- Never invent facts — missing data → `[NEEDS USER: what's needed]`
- **Flag lifecycle (Kev directive 2026-07-19)**: every `[NEEDS KEV]` flag ALSO gets an entry in `questions/NEEDS-KEV Register.md` (the single answer surface). When Kev writes an answer there, the SAME session must process it: propagate the answer to every flagged page, remove the inline flags, log the resolution, delete the register entry. Never re-flag an answered question. Flags without processing = the failure mode, not diligence.
- Compiled docs are drafts only — never publish or send anything

## Operations (any agent)

- **Ingest**: read a source from `./`, extract entities/concepts/ideas, create or update wiki pages with frontmatter + wikilinks, write a summary page in `wiki/sources/`, update index, log (top), and hot cache. Batch = one agent per source, no shared mutable state; each agent touches only its own new pages, then a single pass merges index/log/hot.
- **Query**: read hot.md → index → drill into pages; answer with citations; file good answers in `wiki/questions/`.
- **Lint**: find orphan pages, dead wikilinks, missing frontmatter, stale claims; report, don't silently fix.
- **Archive**: move cold sources to `.archive/` to keep `.raw/` clean.
- **Gitask (Task System)**: Manage task states, commit progress, and transfer lessons/context between agent runs in `wiki/tasks/`.
  - Check out a task with `python gitask.py checkout T-XXX`.
  - Log progress with `python gitask.py commit -m "<message>"`.
  - End a session with `python gitask.py handoff --lesson "<lesson>"` to write the carry-packet and next steps.
  - Wake up the next agent with `python ../.raw/gitask.py wake [--agent grok|claude|kimi|codex]` to pass lessons learned and resume automatically. Default wake agent is `grok` (Claude is not the monopoly).

## Multi-agent rules

- Parallel ingest agents are isolated: read-only on `./` and existing wiki, write-only to their own new pages.
- index.md, log.md, hot.md are merged by the orchestrator after fan-out — workers never race on them.
- Every log entry states which agent/op produced it (`op by: Grok`, `op by: Claude Code`, … — never assume Claude).
- **Continuous Learning Loop**: When an agent finishes its execution segment, it MUST call the `handoff` operation to log lessons and structure the next steps. The next run is awakened by the user or launcher using `wake` to preserve operational negentropy.

** USER WILL BE DUMPING INTO TOP FOLDER ** 