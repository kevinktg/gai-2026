# AGENTS.md — Good AI Business Vault (`03`)

> **Canonical agent instructions for EVERY harness.** Grok · Claude Code · Kimi · Codex · Cursor · Gemini · Jules · anything else that lands here.
>
> Harness-specific files (`CLAUDE.md`, `wiki/CLAUDE.md`, `.grok/`) are **thin adapters only**. If they conflict with this file on vault ops, **this file wins**. Current status (what's true *now*) lives in `STATE.md` — where STATE and this file disagree about *state*, STATE wins.

---

## What this is

Not a code repo. Kev's **Good AI business vault** (Obsidian): client proposals, the voice-stack offer, publish-ready articles, financials, and a wiki-indexed knowledge layer. No build/lint/test suite. Python scripts run via root `.venv` when present.

**Scope: Good AI project only.** Sibling vaults (`..\01`, `..\02`, `..\_content`, etc.) are separate. No cross-project routing, no life-wide boards. Off-domain material → tell Kev, leave it.

---

## Authority chain (read in this order)

| Priority | File | Role |
|----------|------|------|
| 1 | **This file** (`03\AGENTS.md`) | Vault-level ops for every agent |
| 2 | `wiki\AGENTS.md` | Wiki **schema** authority (structure, frontmatter, log format, hard rules, gitask, multi-agent rules) |
| 3 | `STATE.md` | Living goals / blocked / next steps (wins on *current status*) |
| 4 | `wiki\hot.md` | ~500-word hot cache |
| 5 | Shared skills/agents | `.agents\skills\` · `.agents\agents\` (multi-harness; see `.agents\README.md`) |
| 6 | Harness adapters | `CLAUDE.md` · `wiki\CLAUDE.md` · `.grok\` · (add others as needed) |

Do **not** treat Claude-only paths as the only source of truth. Shared persistence is the **file vault** (`memory\`, `STATE.md`, `wiki\`), not any single product's MCP or plugin stack.

---

## 🔴 ENTRY GATE — before ANY work

*Kev-mandated mitigation (session 10, 2026-07-19). Not optional. Binding on every harness.*

**First thing every session: SCAN, then answer the four questions OUT LOUD from the scanned sources (cite each). Do not start the task until all four are filled.**

Scan set (in order):

1. This file
2. Latest dated extraction / handoff in `memory\`
3. `STATE.md`
4. `wiki\hot.md`
5. `wiki\index.md` (as needed)
6. Native file memory if present: `~\.claude\projects\C--Users-kevin-Documents-03\memory\MEMORY.md` (Claude native store — readable by any agent; do not wait on MCP)

Hard rules:

- `agentmemory` / `serena` / `headroom` MCP are **unreliable** across sessions. Do **not** block on them. File memory + the scan set above **are** the context.
- Answer from scanned sources, never from assumption. **Never say "I don't have context"** — this folder exists to give it to you.
- Before declaring any tool missing/broken, **RUN it first** (e.g. `obsidian help`). Trust Kev's direct statements; VERIFY before declaring absence.
- **INVOKE skills; do not reimplement them by hand.**

### The four answers (fill THIS session — do not copy a prior agent's blanks)

1. **WHO IS KEV?** → `user-kev-profile` / latest `memory\` extraction → ______________________
2. **WHAT IS THIS REPO?** → this file §What this is + `wiki\hot.md` → ______________________
3. **WHAT IS ITS PURPOSE?** → this file + `STATE.md` Goal → ______________________
4. **WHAT IS THE NEXT TASK?** → `STATE.md` + `wiki\tasks\` + `wiki\hot.md` open flags → ______________________

---

## ⚙ FORGE (execution protocol)

Per concept/task:

- **F — FUNCTION.** Problem → brainstorm → gaps → smart questions.
- **O — OPENLY.** Clarify · Verify · **Test**. Gate: can you explain handoff **without** looking at the files? If not, you copied.
- **R — REITERATE.** Simplify → extend / modify / debug / adapt.
- **G — GROW.** Capture insight (notes / teach / review later).

Error routing: O fails → back to F. R fails → back to O.

---

## Session start (all agents, in order)

1. Latest `memory\YYYYMMDD-...md` extraction or CTP handoff — do not re-interrogate Kev.
2. `STATE.md`
3. `wiki\hot.md`
4. `wiki\index.md` as needed
5. Optional: file-memory / MCP recall **if live** — never block if dead

Kev ritual verbs: **"entry"** = read latest extraction first; **"extract"** = write a new day file into `memory\`. Day files never sit loose at root.

Continuity ritual he trusts most: carry-packet (`/context-transference` or equivalent) + `STATE.md` refresh at session boundaries.

---

## Multi-harness map (parity — Claude is not the boss)

| Harness | Auto-loads | Adapter / extras | Wake CLI |
|---------|------------|------------------|----------|
| **Grok** | `AGENTS.md` + `CLAUDE.md` (compat) + `.grok\rules\` | `.grok\` project dir | `grok` |
| **Claude Code** | `CLAUDE.md` (must defer here) | `wiki\CLAUDE.md`, `.claude\` plugins | `claude` |
| **Kimi** | this file if configured | — | `kimi` / `kimi-cli` |
| **Codex** | `AGENTS.md` | — | `codex` |
| **Cursor / others** | `AGENTS.md` | vendor rules dirs | vendor CLI |

**Rules of parity:**

1. Any agent may complete any vault task that the files allow. No task is "Claude-only" unless it truly requires a Claude-only binary (rare).
2. Wiki schema = `wiki\AGENTS.md` for everyone.
3. Log every op with the **actual** agent name (`op by: Grok`, `op by: Claude Code`, …).
4. `python .raw\gitask.py wake --agent grok|claude|kimi|codex` — default is no longer Claude monopoly in docs; pick the harness Kev wants.
5. Skills live in **`.agents\skills\`** (canonical multi-harness copy), plus `skills\`, `~\.claude\skills\`, `~\.grok\skills\`, plugin caches. **Prefer `.agents` first.** Read the skill file and run it — do not reimplement. Transferability audit: `.agents\TRANSFER-MATRIX.md`.

---

## Architecture

```
03\                     project root (business artifacts; Claude runtime pollution — see Security)
├── AGENTS.md           ← YOU ARE HERE (multi-harness authority)
├── CLAUDE.md           ← Claude-only thin adapter
├── STATE.md            ← living state
├── README.md           ← humans
├── memory\             ← day extractions + CTP handoffs (YYYYMMDD-...)
├── .grok\              ← Grok project config / rules / skills (optional)
├── .claude\            ← Claude project config (do not treat as vault brain)
├── skills\             ← project skills (any harness may invoke)
├── deliverables\       ← client-facing drafts
├── Good'Ai\            ← PUBLISH-READY articles + ABS
├── LEGIO-export\       ← PARKED until Kev calls it up
└── wiki\               ← knowledge layer (flattened 2026-07-19; never re-nest wiki\)
    ├── AGENTS.md       ← schema authority
    ├── CLAUDE.md       ← Claude wiki adapter
    ├── index.md, log.md, hot.md, overview.md, purpose.md
    ├── company\, monetization\, sources\, entities\, concepts\
    ├── decisions\, intel\ (lab\ = quarantine), questions\, tasks\
    ├── meta\, canvases\, _templates\, .raw\
```

---

## ⚠ Security — root is polluted

`.credentials.json` and a **copied Claude Code runtime** (`settings.json`, `shell-snapshots\`, `session-env\`, `plugins\`, `projects\`, …) sit at 03 root. Not git-tracked, but **do not commit, sync, or share the root** until cleaned. Before ANY cleanup/moving/syncing, read `wiki\meta\pollution-audit-2026-07-17.md`. Moving the runtime out is a pending Kev decision — do not do it unprompted.

---

## Non-negotiable wiki rules (full set: `wiki\AGENTS.md`)

- `.raw\` sources are **immutable** — never modify. Kev dumps into the TOP folder → route into `.raw\`, then ingest.
- Every ingest updates `index.md`, `log.md` (append-only, **new entries at TOP**, format `## [YYYY-MM-DD] <op> | <title>`), and `hot.md` (full overwrite, ≤500 words).
- Never invent facts → `[NEEDS USER: what's needed]`. No new SKUs/services in canon without PRD or research evidence.
- Experiments quarantine in `wiki\intel\lab\`; locked decisions stay locked.
- Compiled docs are **drafts only** — never publish or send. Default output length 1–2 pages unless Kev says "MAX mode".
- Flag lifecycle: every `[NEEDS KEV]` also goes in `wiki\questions\NEEDS-KEV Register.md`. When Kev answers, **same session** processes it (propagate, unflag, log). Never re-flag answered items.
- Ingest transport = Obsidian CLI binary **`obsidian`** (not `obsidian-cli`). Crosslink gate: `obsidian backlinks file="<Title>" total` ≥ 8. Filesystem-Grep reconstruction is inferior.
- Canvas-local Claude plugin hook can kill multi-write agents mid-ingest — disable/scope before multi-write fan-out (see Failure Log).

---

## Commands (tool-agnostic)

```powershell
# Gitask (script: .raw\gitask.py; tasks: wiki\tasks\; docs: wiki\gitask.md)
python .raw\gitask.py checkout T-XXX
python .raw\gitask.py commit -m "<message>" --lesson "<lesson>"
python .raw\gitask.py handoff --lesson "<lesson>"
python .raw\gitask.py wake --agent grok      # or claude | kimi | codex

# Log rollup (vault root = 03 after flatten)
python C:\Users\kevin\.claude\skills\wiki-fold-py\fold.py --vault C:\Users\kevin\Documents\03

# Semantic dedup (needs ollama)
python C:\Users\kevin\.claude\skills\wiki-tiling-py\tiling_check_win.py --vault C:\Users\kevin\Documents\03

# Vault lint (local)
python wiki\meta\wiki_lint.py
```

---

## Content locations

- `Good'Ai\` — PUBLISH-READY articles (5 queued) + ABS templates
- `deliverables\` — demo audit, workshop one-pager, engagement terms, anti-fab harness
- `LEGIO-export\` — LEGIO/STRAWHATS cascade, **PARKED-v31** until Kev calls it up
- `skills\smb_ai_opportunity_audit\` — fused audit skill
- Course PDFs at root = coursework, not vault content

---

## Operating notes for Kev

- Less narration, more output. Findings first. Paste-ready Markdown.
- Don't hand him forms — interview or extract.
- External metrics only when judging his work (he over-criticizes his own).
- Positioning is **OPERATIONAL**, never legal — regulatory items = risk flags for the client's lawyer.
- "Kez" = Kev; "Kimmy" acceptable.

---

## ⚠ FAILURE LOG (all harnesses — do not repeat)

Full detail: `memory\20260719-session-failure-log.md`.

1. **Run the startup protocol FIRST.** Skipping the scan set is the spiral. Files > product memory.
2. **INVOKE skills fully** — no hand-rolled partial reimplementations.
3. **Canvas-local write-killing hook** (Claude plugin): PostToolUse on `Write|Edit` can stop after first write. Disable (`"claude-canvas@canvas-local": false` in project Claude settings) or scope to `.canvas` **before** multi-write ingest agents.
4. **When Kev says a tool exists, VERIFY before declaring absent.** Obsidian CLI binary is `obsidian`. Gate = `obsidian backlinks … total` ≥ 8.
5. **Never count done until gated.** Agent "completed" claims without the backlink gate left zero-connection stubs.

**Ingest bookkeeping status (verify live, do not trust stale):** pages may be written and CLI-gated while `index.md` / `log.md` / `hot.md` / `.raw\.manifest.json` still lag — unfinished bookkeeping means not "ingested" per skill definition. Check `STATE.md`.

---

## Skill routing (preferred names — any harness)

Prefer installed skill contracts over improvisation:

| Intent | Preferred skill / path |
|--------|------------------------|
| Ingest source | `wiki-ingest` (claude-obsidian skill tree or equivalent) |
| Query vault | `wiki-query` |
| Lint | `wiki-lint` + `wiki\meta\wiki_lint.py` |
| Save insight | `save` / `wiki-connect` |
| Research loop | `autoresearch` |
| Handoff packet | `context-transference` |
| STATE refresh | `state-architect` |

If a skill is missing in **this** harness, read the skill file from disk and execute its steps — do not invent a parallel procedure.

---

*Last multi-harness integration: 2026-07-19 · op by: Grok · reason: Claude Code no longer sole root authority.*
