---
type: meta
title: "CLAUDE — Claude-specific vault env"
status: active
created: 2026-07-05
updated: 2026-07-21
tags: [meta, claude, harness]
---

# CLAUDE.md — Claude-specific env for this vault

**Vault multi-harness authority:** root [`../AGENTS.md`](../AGENTS.md). **Wiki schema:** [AGENTS.md](AGENTS.md). Read those first — they are the authority. This file only adds what is Claude-specific.

## Skill routing (Claude Code / Cowork)

- Ingest → `claude-obsidian:wiki-ingest` ("ingest [file]", "ingest all" = parallel wiki-ingest agents)
- Query → `claude-obsidian:wiki-query`
- Lint → `claude-obsidian:wiki-lint`
- Save chat insight → `claude-obsidian:save`
- Research loop → `claude-obsidian:autoresearch`

## Env notes

- New PC (2026-07-19): old Cowork-mount notes removed as stale. Native Windows paths only.
- `.git/` in this folder is a dead husk (no objects dir) — pending manual delete; real repo is `03\.git` one level up.
- Wiki flattened 2026-07-19: knowledge layer (index/log/hot/company/…) lives directly in this folder. Never re-nest a `wiki/` subfolder.
- Obsidian Local REST API MCP (`obsidian-mcp-tools`) may be pointed at another vault — verify with `get_server_info` before using it here.

** USER WILL BE DUMPING INTO TOP FOLDER ** 

## Lint policy — dupes get culled (Kev directive 2026-07-17)

Every `claude-obsidian:wiki-lint` run here includes a dedup cull:
1. Hash pass: byte-identical raw sources → quarantine in `.raw/_dupes/`, log it.
2. Semantic pass (if ollama running): `python C:\Users\kevin\.claude\skills\wiki-tiling-py\tiling_check_win.py --vault C:\Users\kevin\Documents\03` — wiki-page pairs ≥0.90 = merge candidates. (--vault updated post-flatten; verify on first run.)
3. Merge: keep canonical page, fold unique content in, add loser's title to canonical `aliases:` frontmatter, delete loser, log the merge (aliases keep old wikilinks resolving).
4. 0.80–0.90 band: report for Kev, never auto-merge.
5. Every cull is a log entry. No silent deletions.
