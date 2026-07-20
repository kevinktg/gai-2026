# 03 — Good AI (Business Vault)

Good AI operations: client proposals (voice stack), publish-ready articles (`Good'Ai\`), financials, Agent-Ops, and a wiki-indexed knowledge layer.

**Agents:** multi-harness. Root **`AGENTS.md`** is the shared authority (Grok · Claude Code · Kimi · Codex · …). Claude is an adapter, not the owner.

## Session start (every agent — do this first)

1. Read root **`AGENTS.md`** — ENTRY GATE + FORGE + multi-harness map.
2. Pass the ENTRY GATE (four answers from a live scan).
3. `STATE.md` — goals / blocked / next.
4. `wiki\hot.md` — recent context (~500 words). Knowledge layer lives directly in `wiki\` (flattened 2026-07-19).
5. `wiki\index.md` as needed.

Harness adapters (optional after the above): `CLAUDE.md` (Claude-only), `.grok\rules\` (Grok).

## ⚠ Warnings

- **`.credentials.json` sits at this folder's root** alongside a copied Claude Code runtime (shell-snapshots, session-env, settings.json, plugins…). Not git-tracked, but do NOT sync/share/commit this folder root until cleaned. Cleanup plan is in the pollution audit — owner decision pending. Before ANY cleanup/moving/syncing: read `wiki\meta\pollution-audit-2026-07-17.md`.
- `03\wiki\` holds the knowledge layer directly. Never nest another `wiki\` inside it. Dead `.git` husk inside `wiki\` pending manual delete.

## Layout

| Path | Role |
|------|------|
| `AGENTS.md` | Multi-harness agent authority |
| `CLAUDE.md` | Claude-only thin adapter |
| `.grok\` | Grok project rules/config |
| `STATE.md` | Living goals / next steps |
| `memory\` | Day extractions + CTP handoffs |
| `wiki\` | Knowledge layer (schema: `wiki\AGENTS.md`) |
| `wiki\canvases\` | Dashboards + Good AI NOW/NEXT/LATER board |
| `Good'Ai\` | PUBLISH-READY articles + ABS |
| `deliverables\` | Client-facing drafts |
| `.raw\` | Tooling + (legacy) raw; ingest raw also under `wiki\.raw\` |

## Rules

- Client/proposal material → route into `.raw\` / `wiki\.raw\`, then ingest.
- Off-domain material → does not get filed here. Wiki is per-project (03 = Good AI only); flag to Kev and leave it.
- Wake any harness: `python .raw\gitask.py wake --agent grok` (or `claude` / `kimi` / `codex`).
