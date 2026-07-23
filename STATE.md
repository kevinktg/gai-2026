# STATE — 03 Good AI Business Vault
*Living state · refreshed 2026-07-20 · overwrite in place; do NOT merge with a carry-packet.*

## Goal
A Good AI business vault whose knowledge layer is fully wiki-indexed, canvas-fronted, cross-linked, and reliably persisted across sessions — client proposals, the offer stack, publish-ready content, and financials captured as verified canon the next session resumes from without re-feeding.

## Constraints
- Wiki flattened 2026-07-19: knowledge layer lives directly in `wiki\`. Never re-nest a `wiki\` inside it.
- Scope: **Good AI business only.** Off-domain (LEGIO, anti-fab-harness research, ADHD-market lab, Model-Handbook articles) is not filed here.
- Kev dumps into the top folder → route into `.raw\`, then ingest. `.raw\` sources are immutable.
- **Crosslink gate ≥8 must be measured on the filesystem, not via `obsidian backlinks`, until the CLI is confirmed pointed at 03.** INVOKE skills fully; never reimplement or partially run them.
- **Crosslink counting standard (tightened 2026-07-20): exclude `meta\`, `log.md`, AND `index.md`.** A catalog entry is bookkeeping, not a connection — counting `index.md` hands every listed page a free +1, which is the same proxy-gaming as a `## Related` link dump. Report the **structural** split alongside the total: structural = inbound from `concepts\`, `entities\`, `decisions\`, `monetization\` (a page that genuinely derives from the source), sibling = source-to-source. A page with many sibling links and zero structural ones is referenced but not used.
- **Ingest runs single-writer.** `scripts\wiki-lock.sh` is absent, so parallel agents have no per-file locking and will silently trample each other.
- Root `AGENTS.md` = multi-harness vault authority (Grok · Claude · Kimi · Codex · …). `wiki\AGENTS.md` = wiki schema. Harness adapters only: root/`wiki` `CLAUDE.md`, `.grok\`. ENTRY GATE + FAILURE LOG live in root `AGENTS.md` (not Claude-owned).
- Never invent facts — missing data → `[NEEDS USER]`. Compiled docs are drafts; never publish/send. Record article stats "as source states"; flag secondary attributions.
- Security: `.credentials.json` + copied Claude runtime sit at 03 root — do NOT sync/commit/share the root until cleaned (`wiki\meta\pollution-audit-2026-07-17.md`).
- Tool-backed memory (agentmemory/serena/headroom MCP) has not been demonstrated working in any recent session — the native file memory (`MEMORY.md` store) is the only channel proven to persist.

## Preferences
- Less narration, more output; findings first; paste-ready Markdown. Don't hand Kev forms — interview/extract.
- External metrics only when judging Kev's work (he over-criticizes his own).
- Continuity ritual Kev trusts most: `/context-transference` + `/state-architect` at every session boundary.
- "Kez" = Kev; "Kimmy" acceptable. Positioning is OPERATIONAL, never legal.

<working-state>

## Tasks
- [ ] Finish wiki-lint: naming/style conventions, Dataview dashboard refresh, canvas map. Checks 1/2/4/6/7/8 done 07-19; check 3 done and remediated 07-20; check 5 partially repaired.
- [ ] Refresh `wiki\meta\lint-report-2026-07-19.md` — its backlink figures came from the wrong vault and are unusable as written.
- [ ] Apply remaining lint fixes after approval: backfill `title:` on 10 canon pages; resolve 7 duplicate concept/monetization filenames; fill/remove ~7 real empty sections.
- [ ] Decide the fate of the 5 off-domain article source pages (migrate to 02 or delete from 03).
- [ ] Produce the `/context-transference` carry-packet for handoff.
- [ ] Ship one of the 5 PUBLISH-READY articles (T-006 publish gate).
- [ ] Actually invoke `agentmemory memory_recall` once to establish whether it is alive or dead, rather than inheriting the verdict.

## In-progress
- [ ] wiki-lint — 7 of 10 checks complete; 9 and 10 correctly skipped (no address counter, no ollama).

## Blocked
- [ ] Parallel/subagent ingest — Reason: `scripts\wiki-lock.sh` absent; without per-file locking concurrent writers silently overwrite each other (the v1.6 corruption mode).

> [!stale] STRUCK 2026-07-20 — a blocker recorded earlier in this same session was FALSE
> "42 of 50 source pages have no raw file; the hash box is unachievable without Kev supplying originals" — **wrong.** `03\.raw\` holds **279 files**, the full source corpus. The claim came from scanning `wiki\.raw\` (which Kev had deliberately emptied so the root would be the only inbox) and never checking the root. The ingest backlog is fully actionable with material already on disk. **Canonical inbox = `03\.raw\`. Canonical manifest = `03\.raw\.manifest.json`.** Do not recreate `wiki\.raw\sources\`. Full account: `memory\20260720-session-failure-log.md` §THREE STRIKES.
- [ ] `obsidian backlinks` as the crosslink gate — Reason: the CLI drives whichever vault is active in Obsidian, currently `02\08-Model-Handbook-2026`; `vault="03"` is ignored. Needs 03 opened as the active vault before the CLI can gate anything here.
- [ ] Move `.claude` runtime + credentials out of 03 root — Reason: pending Kev approval per the pollution audit.
- [ ] 7 duplicate concept/monetization filenames — Reason: merges need Kev's scope/merge decision (lint-cull policy).
- [ ] Confirmation that the canvas-local hook is gone in practice — Reason: hooks load at session start and persist in memory; only a restarted session can demonstrate removal.

## Key Decisions
- Crosslink counting moves to the filesystem — Reason: the Obsidian CLI silently measured a different vault, so every gate number it produced was meaningless; a wrong instrument is worse than a crude one.
- Ingest is judged by page substance, not crosslink count — Reason: the ≥8 gate was cleared by a bare `## Related` link dump on pages carrying a fifth of their source; a gate that counts a proxy gets satisfied by the proxy.
- The 5 `Good'Ai\` articles are off-domain for 03 — Reason: Kev, 2026-07-20; they are Model Handbook 2026 / AI-Anthropology material and 02 already holds the matching test folders.
- canvas-local deleted outright rather than disabled — Reason: it was a fake global marketplace created when Kev asked for canvas scoped to the project; the `false` flag never suppressed it because it loaded from `local-marketplaces\`, and 03's own settings snapshot had it `true`.
- Ingest runs single-writer — Reason: no lock script exists; this is a second stub-producing mechanism independent of the hook.
- Reliable memory channel = native file store — Reason: no MCP memory call has been demonstrated working across recent sessions.

## Next Steps
1. Open 03 as the active Obsidian vault, then re-test `obsidian backlinks file="Trillet" total`. Done when it returns a number instead of *File not found*.
2. Finish wiki-lint checks: naming/style, Dataview dashboard, canvas map. Done when `wiki\meta\lint-report-2026-07-20.md` covers all 10 checks with filesystem-derived figures.
3. Ask Kev the open decisions (off-domain article migration, duplicate-filename merges, which article ships) and process them the same session. Done when answered in the NEEDS-KEV Register and actioned.
4. Restart the session and confirm no canvas PostToolUse message follows a markdown write. Done when a `.md` write completes with no hook output.

## Critical
- The invalid gate numbers are still quoted in `wiki\meta\lint-report-2026-07-19.md` and the R8 carry packet. Any session reading those will re-inherit false verification. High-impact.
- Do NOT sync/commit the 03 root (credentials + runtime pollution) until cleaned. High-risk.
- `[AMBIGUOUS: whether the 5 off-domain article pages should be migrated to 02 or deleted from 03]` — strongest interpretation: migrate, since 02 already holds the source experiments and the articles are publish-ready assets. Not actioned without Kev.

</working-state>

## Completed
- [x] Routed all 9 sources into `wiki\.raw\sources\` with MD5 hashes — the route step had never been performed.
- [x] Re-ingested the 4 in-scope sources from stub to full synthesis (Demo Audit, Engagement Terms, NotebookLM Workshop, SMB Audit Skill).
- [x] Repaired reciprocal-backlink debt on `AI Readiness Audit`, `Lean Proposal Logic`, `Discovery Framework`.
- [x] Deleted canvas-local: 3 directories + 5 registry entries across `~\.claude` and the 03 runtime snapshot.
- [x] Updated `index.md`, `log.md`, `hot.md`, `.raw\.manifest.json` for the 2026-07-20 batch.
- [x] Wrote `memory\20260720-session-failure-log.md`.
- [x] Earlier (07-19): 9 ingest clusters written; lint script + report; multi-harness integration; portable `.agents\` pack.

## Verified
- [x] Obsidian CLI targets the wrong vault (evidence: `obsidian files total` → 1135 with folders `04-MBTI-TEST`/`03-PIQUE-TEST`; `backlinks file="Trillet"` and `file="Good AI"` → *File not found*; `vault="03"` returns the same 1135).
- [x] 4 in-scope sources pass all five bookkeeping boxes (evidence: filesystem crosslink counts excluding `meta\` → Demo Audit 20, Engagement Terms 12, NotebookLM Workshop 11, SMB Audit 10; manifest hashes MATCH live disk; index/log presence confirmed by string match).
- [x] canvas-local fully removed from disk and registries (evidence: all four paths return `False` on `Test-Path`; recursive JSON scan → "none — clean"; all six touched JSON files re-parse valid).
- [x] Stale claim corrected (evidence: `concepts\Voice Operating Layer.md:40` now reads 99.97% / ~13 min against canonical `entities\Trillet.md:72`; prior 99.99% / ~53 min pairing was internally inconsistent — 99.99% is ~4.3 min/month).
- [x] `03\.claude\settings.json` parses after edit (evidence: `ConvertFrom-Json` → "VALID JSON").
- [ ] **NOT verified:** that the canvas hook has stopped firing — it continued firing after deletion for the remainder of the session, as expected for in-memory hooks.
- [ ] **NOT verified:** agentmemory MCP liveness — declared dead from `STATE.md` inheritance, never actually invoked. Previous "Verified" entry on this point rested on transcript greps, not a call.

## Constraints (re-affirmed — audit zone)
- Good AI scope only; never re-nest `wiki\`; `.raw\` immutable; never invent facts (`[NEEDS USER]`).
- Do NOT sync/commit the 03 root until cleaned.
- **Measure crosslinks on the filesystem, not via `obsidian backlinks`, until 03 is the active vault.**
- **Single-writer ingest until `wiki-lock.sh` exists.**
- INVOKE skills fully; native file memory is the proven channel.
- Answer the root `AGENTS.md` ENTRY GATE four questions from a fresh scan every session before starting work (every harness).
