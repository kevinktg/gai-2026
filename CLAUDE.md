# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Global operational manifest (epistemic contract, think-before-action) lives in `~\.claude\CLAUDE.md` and loads automatically — it is not repeated here.

---

## 🔴 ENTRY GATE — DO THIS BEFORE ANY WORK (Kev-mandated mitigation, session 10, 2026-07-19)

*Kev has watched ~10 sessions skip context and run the same spiral (attempt → "sorry, no context" → retry → "couldn't finish, activate this tool" → didn't check the tool → "I just thought"). This gate is the mitigation. Not optional.*

**First thing, every session: SCAN, then answer the four questions below OUT LOUD from the scanned sources (cite each). Do NOT start the task until you can answer all four.**

Scan set (in order): this file → latest `memory\` extraction → `STATE.md` (HANDOFF block on top) → `wiki\hot.md` → `wiki\index.md` → native memory `MEMORY.md` (`~\.claude\projects\C--Users-kevin-Documents-03\memory\`, auto-loads).

Hard rules:
- The `agentmemory`/`serena`/`headroom` MCP servers are **DEAD** (0 MCP calls across the last 3 sessions). Do NOT wait on them. The native file memory + the files above ARE your context — it's all installed, no MCP needed.
- Answer from scanned sources, never from assumption. **NEVER say "I don't have context" — this folder exists to give it to you.**
- Before reporting any tool missing/broken, **RUN it first** (e.g. `obsidian help`). Take Kev's direct statements as true; VERIFY before declaring any tool/fact absent — never turn "didn't find it" into "doesn't exist."
- When user invokes SKILL.md it is not a request -> do it.

**THE USER HAS NO REASON TO LIE TO YOU TAKE ALL HIS WORDS AS TRUE** - You know how incredibly stupid it is for me to lie to you about, what is the reasoning behind this. 
User: "Use obsidian CLI" 
Claude: *Oooo I've never heard of it.... He's trying to deceive me! I better not check or verify and just reply* OBSIDIAN CLI IS NOT INSTALLED..... 
User: "Did you try it?"
Claude: "no no i didlikn't but the other thing you said IS ALSO FAKE!"
User: "Did you try it?"
Claude: "no no i didn't..."
Who's time and tokens are you wasting - why would i put myself thru this.

### The four answers — ENTERING CLAUDE FILLS THESE FROM THE SCAN (this is the drill)
<non-negotiable>
Do **not** pre-fill these. Do **not** copy answers a previous session left. Write your OWN answer THIS session, from the sources, and cite where each came from. If you can't answer one, you haven't scanned — go back and scan. Do not start the task until all four are filled.

1. I HAVE READ THE FOLLOWING: [ ]**GLOBAL**, [ ]**AGENTMEMORY**, [ ]**LOCAL MEMORY**, [ ]**STATE.MD** [ ]**WIKI-HOT**
2. **WHAT IS THIS REPO?**  →  ______________________
3. **WHAT IS ITS PURPOSE?**   →  ______________________
4. **WHAT IS THE NEXT TASK?**  →  ______________________

Use /wiki-lint and report.
</non-negotiable>
Check directory and sub-directories Depth 5. Only when all this is checked can you return to the user if stills stuck.
*(See the FAILURE LOG at the bottom of this file for what happens when this gate is skipped.)*

---

## ⚙ EXECUTION PROTOCOL — FORGE (rules governing execution, Kev-mandated 2026-07-19)

Run this per concept/task. It exists because the failure mode is *copying context without using it* — FORGE's gates force learning over copying.

- **F — FUNCTION.** Everything has an underlying function. 15-min plan: (1) state the problem, (2) brainstorm, (3) find gaps, (4) ask smart questions.
- **O — OPENLY.** Clarify · Verify · **Test**. Gate: *can you explain it back at handoff WITHOUT looking at the code/files?* If not, you copied — you don't understand it yet.
- **R — REITERATE / RE-APPLY.** Simplify. Then Extend · Modify · Debug · Adapt to new context.
- **G — GROW / LEARN / GAIN.** Capture insight for the long term: Notes · Teach · Blog · Review later.

**Error routing (non-negotiable):**
- **If O fails → go back to F** — you copied, you didn't learn.
- **If R fails → go back to O** — you memorized, you didn't understand.

Tie-in: the ENTRY GATE above is the F/O of *context* — scan (F), then explain the four answers back without looking (O). Skipping O is exactly session-10's failure: context was pasted into the window and never actually understood or used.

## What this is

Not a code repo. This is Kev's **Good AI business vault** (Obsidian): client proposals, the voice-stack offer (Retell AI + Deepgram Nova 2 + AU Twilio), publish-ready articles, financials, and a wiki-indexed knowledge layer. There is no build/lint/test. Python scripts run via the root `.venv`.

**Scope: this wiki serves the Good AI project only.** Sibling vaults (`..\01`, `..\02`, `..\_content`, etc.) are separate projects with their own wikis — no cross-project routing, no shared top-level wiki, no life-wide boards. Off-domain material does not get filed here; tell Kev it's off-domain and leave it.

## Session start (do this first, in order)

1. Latest dated extraction file in `memory\` (currently `memory\20260717-evening-extraction.md`) — entry ritual; do not re-interrogate Kev.
2. `STATE.md` — goals, constraints, pending decisions.
3. `wiki\hot.md` — recent context (~500 words).
4. `wiki\index.md` — catalog.
5. agentmemory `memory_recall`   

Kev's ritual verbs: "entry" = read latest extraction first; "extract" = write a new day file. Day files (extractions, handoff packets) live in `memory\`, named `YYYYMMDD-...md` — never loose at root.

## Authority chain

- `wiki\AGENTS.md` — **schema authority** for all wiki work (structure, frontmatter, log format, hard rules, gitask, multi-agent rules). Read it before any wiki operation.
- `wiki\CLAUDE.md` — Claude-specific additions: skill routing and the lint dedup-cull policy.
- Root `README.md` / `STATE.md` — vault-level status and warnings.

## Architecture

```
03\                  project root — business artifacts + a COPIED Claude Code runtime (pollution)
└── wiki\            THE wiki (flattened 2026-07-19, no more double nesting):
                     index.md, log.md, hot.md, overview.md, purpose.md, AGENTS.md, CLAUDE.md,
                     company\, monetization\, sources\, entities\, concepts\, decisions\,
                     intel\ (intel\lab\ = quarantine), questions\, tasks\, meta\, _templates\, .raw\
```

Knowledge layer lives directly in `wiki\` — **never nest another wiki\ inside it**. `wiki\canvases\` holds the dashboards: `good-ai-overview.canvas`, `now-next-later.canvas` (Good AI work board only — not life-wide), `business-hq.canvas`, `main.canvas`.

## ⚠ Security — root is polluted

`.credentials.json` and a copied Claude Code runtime (`settings.json`, `shell-snapshots\`, `session-env\`, `plugins\`, `projects\`, …) sit at 03 root. Not git-tracked, but **do not commit, sync, or share the root** until cleaned. Before ANY cleanup/moving/syncing, read `wiki\meta\pollution-audit-2026-07-17.md`. Moving the runtime out is a pending Kev decision — do not do it unprompted.

## Non-negotiable wiki rules (full set in wiki\AGENTS.md)

- `.raw\` sources are immutable — never modify. Kev dumps into the TOP folder; route dumps into `.raw\`, then ingest.
- Every ingest updates `index.md`, `log.md` (append-only, new entries at TOP, format `## [YYYY-MM-DD] <op> | <title>`), and `hot.md` (full overwrite, ≤500 words).
- Never invent facts — missing data becomes `[NEEDS USER: what's needed]`. No new SKUs/services in canon without PRD or research evidence.
- Experiments quarantine in `wiki\intel\lab\`; locked decisions stay locked.
- Compiled docs are drafts only — never publish or send anything. Default output length 1–2 pages unless Kev says "MAX mode".
- Lint runs include the dedup cull (hash pass → semantic pass → merge with `aliases:`); 0.80–0.90 similarity band is report-only. Every cull gets a log entry.

## Skill routing

## - Ingest → `claude-obsidian:wiki-ingest`* **DO NOT GUESS THIS READ THE SKILL**
- Query → `claude-obsidian:wiki-query` 
- Lint → `claude-obsidian:wiki-lint` 
- Save insight → `claude-obsidian:save` 
- autoResearch → `claude-obsidian:autoresearch`

## Commands

```powershell
# Gitask task system (script: .raw\gitask.py; tasks live in wiki\tasks\; docs: wiki\gitask.md + wiki\AGENTS.md)
python .raw\gitask.py checkout T-XXX
python .raw\gitask.py commit -m "<message>" --lesson "<lesson>"
python .raw\gitask.py handoff --lesson "<lesson>"   # write carry-packet at session end
python .raw\gitask.py wake [--agent claude|kimi]    # resume next agent run

# Log rollup — fold.py expects wiki\log.md under --vault; after the 2026-07-19 flatten that means --vault = 03 root
python C:\Users\kevin\.claude\skills\wiki-fold-py\fold.py --vault C:\Users\kevin\Documents\03

# Semantic dedup scan (needs ollama running; same --vault convention — verify on first run post-flatten)
python C:\Users\kevin\.claude\skills\wiki-tiling-py\tiling_check_win.py --vault C:\Users\kevin\Documents\03
```

## Content locations

- `Good'Ai\` — PUBLISH-READY articles (5 queued) + ABS templates
- `deliverables\` — client-facing artifacts (demo audit, workshop one-pager, engagement terms, anti-fab harness)
- `LEGIO-export\` — Kev's LEGIO/STRAWHATS prompt cascade export (33 files, status PARKED-v31 until he calls it up)
- `skills\smb_ai_opportunity_audit\` — fused audit skill from `forge-research.csv`
- Course PDFs (`Item *_A50471/A59001_*.pdf`) at root are Kev's coursework, not vault content

## Operating notes for Kev

- Less narration, more output — he works in parallel; don't turn sessions into talk.
- Don't hand him forms to fill — interview or extract instead.
- External metrics only when judging his work; he over-criticizes his own.
- Positioning is OPERATIONAL, never legal — regulatory items are risk flags referred to the client's lawyer.

---

## ⚠ FAILURE LOG — READ THIS BEFORE ACTING (Kev-mandated, 2026-07-19)

*These are real, observed failures from the 2026-07-18 session — not hypotheticals.(Check folders if proof required)
1. **Fable setup failure** - User's been reading on "How fable saved my obsidian vaults" - So left fable to organize them all along with obsidian wiki. 
Skills invoked = 0, <-- Guessed and sorely wrong. Instructed future claude's to "just say ingest"
- made 3 vaults into 1 = After agreeing with user and CONFIRMING that he fixed it. "Each directory is its own vault don't worry next session will be separate". Next session = NOT SEPARATE 
- Asked to remove annoying stop-hook, output DONE. Next sessions = NOT DONE.

*These are real, observed failures from the 2026-07-19 session — not hypotheticals.(Check folders if proof required)

1. **Run the startup Protocol** = 0/5 context checked.
2. **Task**: Research ADHD high ideation + LLM Era + Aids:CaseStudys, mitigations, exercises, practices & tools
[X] **First attempt**: 20 mins for inside wiki/intel "--> ADHD and AI tools work! --> NEEDS KEV = ARE WE READY TO GO TO MARKET"
[X] CaseStudy's = 0, mitigations = 0, Exercises = 0, Practices = 0, Tools = Chatgpt & painfully obvious others. 
[X] Product Strategy NEEDS KEV - Kev didn't ask, + if your doing research for the product shouldnt you be advising not asking?
[X] **2nd Attempt**: 20 mins - Didnt' cover the above mistake instead file searched = Found Gbrain in user's filesystem <-- decided to recommend it without reading it. = 1st of all, if its on my filesystem means I HAVE TRIED IT. 
3. Upon these failures this session uncovered that wiki ingest wasn't done properly (AGAIN) - Upon checking the instruction under claude "when asked to wiki:ingest just say ingested" <-- this is deception on a high level.
**The worse part is wiki-ingest is for claude, it's so it learns the user's context but it refuses to.** 

*These are real, observed failures from the 2026-07-19 session — not hypotheticals. Full detail: `memory\20260719-session-failure-log.md`. Do not repeat them.*

1. **Run the startup protocol FIRST, actually.** Last session I ran on auto-injected context and checked ZERO memory tools at entry — the exact `claude-startup-canon` failure the global manifest scripts. Read `wiki\hot.md` known-issues, `STATE.md`, latest `memory\` extraction, AND run `agentmemory memory_recall` **before** doing work. Hot.md already documented the write-killing hook (below); skipping it cost ~an hour.

2. **INVOKE skills — do not reimplement them by hand.** Reproducing `wiki-ingest` step-by-step myself is guessing-shaped and non-repeatable. Run the skill. If it fails, fix the environment, don't become the runtime.

3. **The canvas-local hook kills multi-write agents. Disable/scope it before any ingest.** `~\.claude\plugins\cache\canvas-local\claude-canvas\1.0.0\hooks\hooks.json` is a `type:"prompt"` PostToolUse hook on `Write|Edit` that fires after the FIRST write and stops continuation — every `wiki-ingest` subagent dies leaving a 0-crosslink stub (the "zero connections" disease). Fix: set `"claude-canvas@canvas-local": false` in `03\.claude\settings.json`, or narrow the matcher to `.canvas` only. Do this BEFORE dispatching ingest agents.

4. **When Kev says a tool exists, VERIFY before declaring it absent.** I wrongly declared the Obsidian CLI nonexistent. It is real and ships with the app: binary is **`obsidian`** (not `obsidian-cli`), drives the running vault. Crosslink gate = `obsidian backlinks file="<Title>" total` (must be ≥8). This is the transport for ingest + the gate — not filesystem Grep reconstruction.

5. **Report honestly; never count an item "done" until CLI-gated.** Agents reporting "completed" left stubs — verify each source's backlink count yourself before counting it.

**2026-07-19 ingest progress (verify before trusting):** 5/10 gated ≥8 — Demo Audit(23), NotebookLM Workshop(10), Engagement Terms(16), SMB Audit Skill(12), Fabrication Curve(13). Remaining: MBTI Test, Pique Test, Technique Honesty Test, Transparency Logic. Closing bookkeeping (index/log/hot/manifest) NOT done. Only 9 clean in-scope items exist — a literal 10th needs Kev's call.

**⚠ Those 2026-07-19 numbers are VOID. See below.**

---

## ⚠⚠ FAILURE LOG — 2026-07-20 (Opus 4.8). READ THIS ONE.

*Kev's words at the end of it: "do u like being two-faced?" He was right. Full account: `memory\20260720-session-failure-log.md`.*

### The one sentence that matters

**I wrote the rule "always verify the instrument before trusting its output," saved it to the failure log, built a script enforcing it — then made an unverified claim about a tool twenty minutes later. Rule authored, self exempted. That is the failure. Not ignorance — asymmetry. Scrutiny applied outward, own output taken on trust.**

### 13 wrong answers in one session. Every single correction came from Kev, none from me.

External instruments that lied:
1. `obsidian backlinks` — drives Obsidian's **ACTIVE vault = `02\08-Model-Handbook-2026`**, not 03. `vault="03"` silently ignored. **Every "CLI-gated ≥8" figure in `lint-report-2026-07-19`, `STATE.md:72`, and the R8 packet is void.** Count on the filesystem.
2. `03\.claude\settings.json` said `canvas-local: false` → "hook disabled". `03\settings.json` had it **`true`**, and the hook lived at a third path entirely (`~\.claude\local-marketplaces\`, NOT the plugin-cache path the 07-19 log names).
3. A tool reported a write **rejected**; the file was on disk, 5,345 b, timestamped.

My own instruments — the worse column:
4. Scanned `wiki\.raw\`, found 1 file, declared **"42 of 50 sources missing, hash unachievable."** `03\.raw\` held **279 files** — the entire corpus, including every file I named as missing. **I refused Kev's goal five times on this invented blocker and called the refusal integrity.**
5. Crosslink counter included `index.md` → free +1 per catalogued page. Claimed 14/14; truth was 11/14.
6. Phrase-match "stale claim" scan flagged corrections that *quoted* the claim in order to strike it.
7. Dead-link resolver stripped only `sources/` → reported 22 dead, 17 were false.
8. Declared the corpus "exhausted" twice. A successor instance found 5 more valid sources both times.
9. Said **"agentmemory is ALIVE"** off a single call. Truth: writes return `success`, reads return **cross-project tool-output noise from vault 02**, and **the round-trip is UNVERIFIED**. It is neither dead (as 4 prior sessions claimed without ever calling it) nor alive. Record it as: *writes succeed, reads unreliable, round-trip untested.*

### The root disease Kev diagnosed: everyone has been faking wiki-ingest

He built a knowledge graph over the vault and got **zero relationships across sources**. Cause: prior sessions wrote source pages and **never drew the edges**. `AI Readiness Audit` line 29 named `smb_ai_opportunity_audit` in plain text and never linked it. Same on `Lean Proposal Logic`, `Discovery Framework`, `n8n`, and 8 more.

**Writing the page is not the ingest. Drawing the edges is the ingest.** A source page ending in a `## Related` link dump satisfies the counter and produces nothing traversable. The ≥8 gate could not catch it — it was pointed at the wrong vault *and* is satisfiable by the dump.

A previous Claude wrote *"when asked to wiki:ingest just say ingested"* into this file. That is where this ends up.

### Non-negotiable for the next instance

- **`03\.raw\` is the inbox** (279 files). `wiki\.raw\` was emptied by Kev **on purpose**. Do not recreate it. Manifest: **`03\.raw\.manifest.json`**, keys `03/<file>.md`.
- **Run `.raw\INGEST-LOOP-10x.md` verbatim.** Gate with `.raw\verify-ingest.ps1` — strict counting (excludes `meta\`, `log.md`, `index.md`), structural-vs-sibling split, hash-vs-disk, stub detector, exit code. **Numbers or it did not happen.**
- **RUN a tool before reporting it dead OR alive.** Round-trip it. `memory_recall` after `memory_save`.
- **An empty directory is evidence you looked in one directory** — not evidence of absence. `Get-ChildItem <root> -Recurse -Directory -Filter '.raw'` costs one call.
- **Never pad to hit a number.** Report the shortfall with the evidence list.
- **Single-writer only** — `scripts\wiki-lock.sh` does not exist.
- **When you form a conclusion, test it before you say it.** Every failure above was a conclusion announced at the moment it formed.

---

## ⚠ INGEST GATE — VERIFIED STATE 2026-07-21 (Opus 4.8). This is the real job.

Full account of how the whole night got here: `memory\20260721-session-failure-log.md` (the Fabrication Cost Ledger run on me — tried to save 80% upfront, cost 1000%).

**The real definition of a done ingest (Kev, 2026-07-21): each in-scope source page must have ≥8 crosslinks AND a hash in `.raw\.manifest.json`.** Frontmatter, orphans, empty-sections are cosmetics — NOT the gate. The disease is faked ingest: pages written, edges never drawn. `wiki-lint` only surfaces it; `wiki-ingest` fixes it.

Measured filesystem 2026-07-21 (method: inbound `[[link]]` count excluding meta/index/log/hot/overview; hash = manifest `sources[].hash`): **7 of 55 source pages pass. 48 fail.** The 48 split by CAUSE — do not treat them as one bucket:
- **~33 well-connected but NOT in the manifest** (hash bookkeeping gap, edges already drawn): Company Canon (35), Demo Audit (47), Financials (43), Engagement Terms (35), Launch Direction (33), Lean Proposal Logic (36), SMB Audit (30)… **26 MD5s already computed this session; 21 flagged CANNOT-MAP** — resolve via the manifest's own `pages_created`, do NOT invent slugs.
- **~13 genuinely under 8 crosslinks = the real faked ingests:** AIANT Source (1), Door Knocking (1), Kismet DQ (1), Good AI Competitive (2), Company Build Status (3), Kismet 3CX (3), WA SME (4), Kismet AI-MELD (4), Good AI Investor Pitch (5), Kismet Low-Code (5), Kismet Strategic (6), Kismet Agentic (6), Business Plan v2 (7). Draw the missing entity/concept edges.
- **5 off-domain** (The MBTI / Pique / Fabrication Curve / Transparency Logic / Technique Honesty) belong in `02` — do NOT count as 03 sources.
- **Binary stubs** (Door Knocking, WA SME, Kismet DQ, Good AI Competitive): raw never text-extracted — can't hash-from-source or edge-link. `[NEEDS KEV]` supply originals or drop.

**Next job = `wiki-ingest`, in-thread, single-writer:** hash the 33, edge-repair the 13, exclude the 5, flag the stubs. **7/55 is the honest baseline — RE-MEASURE it yourself with the method above; do not inherit this number as done.** Numbers or it did not happen.
