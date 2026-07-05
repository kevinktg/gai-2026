# gai-2026

## Orchestration layer

**Multica / ORG2** is the main orchestration layer for building the self-improving agent system. Multica is the cross-project orchestration layer (it spans all projects, not any single repo); per-project planning (GSD phases/tasks) maps into Multica issues. The agency-agents and Kevin's own agent collection are applied on Multica, which reaches all our repos.

Cross-model LLM wiki: `/understand-anything:understand` — the shared knowledge-graph wiki usable across models, because it builds on canvas as the front end.

MCP servers are hooked up, but mostly run in WSL (consistent with the code-KB split below).

## Tools at hand

Notion · Claude · ChatGPT · Gemini · Grok · Kimi · DeepSeek · OpenCode · CrushCLI · GitHub Copilot · Obsidian · Canva · Figma · NotebookLM · Openwork · Cowork · Kimiclaw · Hugging Face

## Local models

Local AI is in play this round. Models on hand (most ~9B):

- `gemma4-12b-qat-nvfp4-gguf`
- `qwen-fable-composer2`
- `qwen-opus`
- `gemma-deepseek`
- `gemma-opus`

## Required skills — install on ALL agents

Every agent surface in the toolset above must have these two skills installed:

| Skill | Version | Purpose |
|---|---|---|
| `context-transference` | CTP v2.4 | Packs a session into a receiver-complete carry-packet for handoff — at ~80% context, on model/session switch, or on `/context` `/qs` `/transfer` `/save` `/handoff`. Producer doctrine only; receiver needs no skill. |
| `state-architect` | v0.2.0 | Creates and maintains `STATE.md` (Goal / Constraints / Preferences / Tasks / In-progress / Blocked / Key Decisions / Next Steps / Critical / Completed / Verified). Every state write must end with `python scripts/lint_state.py <STATE.md>` and a `STATE LINT PASS` line. |

Canonical source on this machine:

- `~/.claude/skills/context-transference/SKILL.md`
- `~/.claude/skills/state-architect/SKILL.md`

Note: `STATE.md` ≠ carry-packet. The packet is a one-shot handoff (consumed once); `STATE.md` is living state, overwritten in place. Both may exist; never merge them.

## Knowledge-base split

KBs are split by content type across runtimes:

| KB type | Runtime |
|---|---|
| Document KB (wikis, notes, vaults, any prose/markdown knowledge) | **Windows native** |
| Code KB (repos, code indexes, code graphs) | **WSL native** |

Agents must respect this split when creating, indexing, or querying a KB: document tooling runs on Windows paths (`C:\...`), code tooling runs inside WSL (`/home/...`).
