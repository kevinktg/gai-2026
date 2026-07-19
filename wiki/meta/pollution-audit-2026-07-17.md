---
type: meta
title: "Pollution Audit — 03 vault root"
created: 2026-07-17
updated: 2026-07-17
tags: [meta, audit, cleanup]
---

# Pollution Audit — `C:\Users\kevin\Documents\03\`

Audit date: 2026-07-17. Recommendations only — nothing moved or deleted. Context: [[index]], [[hot]]; same-day ingest: [[Lean Proposal Logic (Ideate 63-73)]], [[Lean Proposal Logic]], [[Tier 1 Hybrid Packaged Solution]].

## (a) Legit vault content — keep

| Item | Note |
|---|---|
| `wiki\` | Live wiki (double-nested — see below) |
| `Good'Ai\` | Publish-ready articles + ABS spreadsheet templates |
| `financials\` | Business records |
| `Agent-Ops\` | Operations material |
| `archive\`, `Canvas Bases\`, `sia-loop\` | Vault content |
| `_index.md`, `CLAUDE.md`, `Untitled.base` | Vault config/index |
| `Item *_A50471/A59001_*.pdf` (~20 files) | Course readings/glossaries — legit but belongs in a `study\` subfolder, not vault root |

## (b) `.claude` runtime pollution — should move out (needs owner OK)

`shell-snapshots\`, `session-env\`, `file-history\`, `sessions\`, `cache\`, `debug\`, `plugins\`, `local-marketplaces\`, `commands\`, `skills\`, `agents\`, `projects\`, `settings.json`, `settings.local.json`, `remote-settings.json`, `policy-limits.json`, `mcp-needs-auth-cache.json`, `.last-update-result.json`, `.last-cleanup`, `history.jsonl`, `.credentials.json`

Pattern matches a Claude Code home directory (`~\.claude`) copied or pointed into `03\` (possibly via `CLAUDE_CONFIG_DIR`). Verify whether a live Claude Code install still reads these before moving anything — moving while live breaks that install.

## (c) Unclear — owner to classify

`downloads\`, `backups\`, `.claudian\`, `.serena\`, `.venv\`, `~$111925-Good-AI-ABS-Template...xlsx` (Excel lock-file artifact, safe to delete once Excel closed)

## Security

- **`.credentials.json` present at `03\.credentials.json`.** NOT tracked by git — `03\.git` tracks only `README.md`; `03\wiki\.git` tracks nothing yet. No committed secret found.
- Risk remains if `03\` is ever synced (cloud drive, Obsidian Sync) or the repo starts tracking root files. Move credentials out of the vault or add explicit `.gitignore` entry at `03\.gitignore`.

## Double-nested wiki

`03\wiki\` is itself vault-shaped (`.obsidian`, `.raw`, `wiki\`, own `CLAUDE.md`, own `.git`). The LIVE knowledge layer is `03\wiki\wiki\` (index/log/hot live there).

Recommendation: treat `03\wiki\` as the vault root going forward (open THAT in Obsidian), or flatten one level: promote `03\wiki\wiki\` → `03\wiki\` contents and merge `.raw`. Flattening touches links — do it deliberately, not casually.
