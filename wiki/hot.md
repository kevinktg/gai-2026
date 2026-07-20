---
type: meta
title: Hot Cache
status: active
created: 2026-07-05
updated: 2026-07-20
tags: [meta, hot-cache]
---
# Hot Cache

Last updated: **2026-07-20 — 13-source batch re-verified + gated; remainder = 4 binary stubs blocked on Kev**. Pages: **203 on disk** (filesystem count; earlier "100" was hand-incremented drift).

---

## Known issues — read before working

- **The crosslink gate was measuring the wrong vault.** Obsidian's active vault is `02\08-Model-Handbook-2026`, not 03. `obsidian backlinks file="Trillet"` and `file="Good AI"` both return *not found*; `vault="03"` is silently ignored. **Every "CLI-gated ≥8" number in `STATE.md:72`, `meta\lint-report-2026-07-19.md`, and the R8 carry packet is invalid.** Use filesystem counting until the CLI is confirmed pointed at 03.
- **A gate that counts a proxy gets satisfied by the proxy.** The 07-19 pages cleared ≥8 via a bare `## Related` link dump while carrying a fifth of their source's content. Crosslink count cannot detect that nothing was learned. Judge an ingest by page substance, not by the number.
- **THE INBOX IS `03\.raw\` — THE ROOT ONE. 279 files, the full source corpus.** Kev **deliberately emptied `wiki\.raw\`** so the root is the only inbox. Do not recreate `wiki\.raw\sources\`. The canonical manifest is **`03\.raw\.manifest.json`** (keys of the form `03/<file>.md`), *not* the one under `wiki\`.
- **Correction, 2026-07-20:** an earlier pass this same session claimed "42 of 50 source pages have no raw file; hash unachievable without originals." **That was FALSE** — produced by scanning `wiki\.raw\` and never looking in `03\.raw\`. Every "missing" source exists. The ingest backlog is fully actionable. See `memory\20260720-session-failure-log.md` §THREE STRIKES.
- **`wiki-lock.sh`, `allocate-address.sh`, `wiki-mode.py` are absent.** No per-file locking ⇒ **parallel ingest agents are unsafe here.** Run ingest single-writer until the lock script exists.
- **canvas-local is fully deleted** (3 directories, 5 registry entries, incl. a copy inside 03's polluted runtime that had it enabled `true`). The write-killing hook was at `~\.claude\local-marketplaces\canvas-local\...`, **not** the plugin-cache path the 07-19 log named. **Removal is unverified in effect until a session restart** — hooks load at startup and persist in memory.
- Root pollution unchanged: `.credentials.json` + copied Claude runtime at 03 root. **Do not commit, sync, or share the root.**

## 2026-07-20 — re-ingest batch COMPLETE + re-verified (13 in-scope sources)

Thirteen Good AI sources ingested/re-ingested and gated this session. All five bookkeeping boxes **re-verified on disk 2026-07-20**: filesystem backlinks ≥8 (excl. `meta\` + `log.md`), raw md5 matching `03\.raw\.manifest.json`, index entry present, log entry present. CLI gate **not usable** — Obsidian's active vault is 02, so `obsidian backlinks` measures the wrong vault; only the desktop `.exe` is on PATH (no `backlinks` subcommand). Filesystem count is authoritative per STATE.md.

Backlink counts (all PASS): Demo Audit 24 · Engagement Terms 18 · SMB Audit Skill 15 · NotebookLM Workshop 13 · Voice Agent Architecture Deep Dive 11 · Good AI Market Analysis Apr2026 11 · SME Automation Strategy Research Plan 10 · Launch Financial Statements 10 · Kismet Feasibility Report Apr2026 10 · Australia AI Talent Gap Research 9 · Pricing Canon Service List 9 · Solo Founder Architecture 8 · Business Process Discovery Framework 8. Two at threshold (Solo Founder, Business Process) confirmed genuine reciprocal links across concept/monetization/source pages — not `## Related` padding.

Canonical inbox = `03\.raw\`. The parallel `wiki\.raw\sources\` tree a prior pass created was removed; its manifest is `.manifest.SUPERSEDED-use-root-raw.json`.

**Off-domain:** the five `Good'Ai\` articles (MBTI, Pique, Transparency Logic, Technique Honesty, Fabrication Curve) are Model Handbook 2026 material belonging in `02`. Flagged `OFF-DOMAIN` in the manifest. `[NEEDS KEV: migrate or delete from 03?]`

## Canon quick facts

- **Good AI Australia** — Perth WA, solo founder [[Kevin Tan]] (ISO/IEC 42001). SME AI automation, voice agents, WA grants.
- **Offers**: Voice Managed 7 tiers $149–$499/mo · Build $1.5K–$8.5K · [[Grant-Ready Suite]] $9,998→$4,999 · [[Fractional AI Architect]] · workshop $2,400 → [[AI Readiness Audit]]
- **[[Trillet]]** = confirmed voice backend, **99.97% SLA canonical** — DISPUTED R-K6 (2026-07-17 draft proposed Retell+Deepgram+Twilio).
- **[[Kismet Finance Group]]**: dead engagement, $10K unpaid, channel removed.

## Open flags

[[NEEDS-KEV Register]] — R-K6 voice stack · R-K7 Kismet pitch · R-K8 Airtable · off-domain article migration · NotebookLM offer-vs-[[NotebookLM Trust Decision]] contradiction.

## Remaining ingest — BLOCKED on Kev (binary originals) — the tenth-source decision

The readable in-scope corpus is fully ingested (13 above). Every un-ingested in-scope source left is a **binary stub** — a pre-flatten summary of a `.docx`/`.pdf` whose text was **never extracted**. They **cannot be honestly deepened**; writing synthesis from a binary you can't read = fabrication (the vault's cardinal failure). Each needs Kev to supply the extracted text or the readable original:

- `pre-engagement-discovery-sop.md` → `Pre-Engagement AI Discovery SOP.docx`
- `door-knocking-script.md` → `Door Knocking Script.pdf` (77 KB)
- `wa-sme-research.md` → `WA SME.docx` (3 MB)
- `goodai-competitive-analysis-apr2026.md` → `GoodAI-Competitive-Analysis-Apr2026.docx` — **note:** its raw is also a "text extraction deferred" stub, and its competitor intel is already captured in [[sources/Good AI Market Analysis Apr2026]] §5, so it may simply be dropped rather than re-ingested.

**[NEEDS KEV]** — supply these 4 binary originals, or say drop them. Until then the deepenable in-scope batch is complete at 13; there is no honest "tenth" beyond it to invent.

Also in `03\.raw\`: `iso42001\` (30 course PDFs — feeds [[T-005]] glossary consolidation), `LEGIO-export\` (PARKED-v31), 14 Kismet source documents, and a `missing:` block in the root manifest listing 7 never-delivered T-004 inbox items.

## Owed

`STATE.md` refresh (still cites invalid gate numbers + resolved hook blocker) · lint naming/style, Dataview dashboard, canvas map · lint check 3 fix at `concepts\Voice Operating Layer.md:40` (**99.99%** vs canonical **99.97%**).
