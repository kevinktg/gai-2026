---
type: meta
title: Hot Cache
status: active
created: 2026-07-05
updated: 2026-07-20
tags: [meta, hot-cache]
---
# Hot Cache

Last updated: **2026-07-20 — re-ingest + gate invalidation**. Pages: **203 on disk** (filesystem count; earlier "100" was hand-incremented drift).

---

## Known issues — read before working

- **The crosslink gate was measuring the wrong vault.** Obsidian's active vault is `02\08-Model-Handbook-2026`, not 03. `obsidian backlinks file="Trillet"` and `file="Good AI"` both return *not found*; `vault="03"` is silently ignored. **Every "CLI-gated ≥8" number in `STATE.md:72`, `meta\lint-report-2026-07-19.md`, and the R8 carry packet is invalid.** Use filesystem counting until the CLI is confirmed pointed at 03.
- **A gate that counts a proxy gets satisfied by the proxy.** The 07-19 pages cleared ≥8 via a bare `## Related` link dump while carrying a fifth of their source's content. Crosslink count cannot detect that nothing was learned. Judge an ingest by page substance, not by the number.
- **THE INBOX IS `03\.raw\` — THE ROOT ONE. 279 files, the full source corpus.** Kev **deliberately emptied `wiki\.raw\`** so the root is the only inbox. Do not recreate `wiki\.raw\sources\`. The canonical manifest is **`03\.raw\.manifest.json`** (keys of the form `03/<file>.md`), *not* the one under `wiki\`.
- **Correction, 2026-07-20:** an earlier pass this same session claimed "42 of 50 source pages have no raw file; hash unachievable without originals." **That was FALSE** — produced by scanning `wiki\.raw\` and never looking in `03\.raw\`. Every "missing" source exists. The ingest backlog is fully actionable. See `memory\20260720-session-failure-log.md` §THREE STRIKES.
- **`wiki-lock.sh`, `allocate-address.sh`, `wiki-mode.py` are absent.** No per-file locking ⇒ **parallel ingest agents are unsafe here.** Run ingest single-writer until the lock script exists.
- **canvas-local is fully deleted** (3 directories, 5 registry entries, incl. a copy inside 03's polluted runtime that had it enabled `true`). The write-killing hook was at `~\.claude\local-marketplaces\canvas-local\...`, **not** the plugin-cache path the 07-19 log named. **Removal is unverified in effect until a session restart** — hooks load at startup and persist in memory.
- Root pollution unchanged: `.credentials.json` + copied Claude runtime at 03 root. **Do not commit, sync, or share the root.**

## 2026-07-20 — re-ingest complete (in-scope)

Four Good AI sources rewritten from stub to full synthesis, all five bookkeeping boxes verified on disk (crosslinks ≥8 excluding `meta\`, hash matching live file, index, log, manifest):

- [[sources/Demo Audit Allied Health]] (20) — worked [[AI Readiness Audit]] demo; 5 silos, [[Five Questions Rule]], priced [[Three-Phase AI Roadmap]], memo + lean proposal
- [[sources/Engagement Terms]] (12) — [[40-40-20 Payment Structure]], [[Delivery on Payment]], [[Adoption Clause]], [[Scope Discipline]], [[Kill Fee and Pause]]
- [[sources/NotebookLM Workshop One-Pager]] (11) — [[AI Knowledge-Ops Day]], $2,400 wedge crediting into the audit
- [[sources/SMB AI Opportunity Audit Skill]] (10) — executable audit pipeline with declared failure mode + circuit-breaker

All nine sources routed into `wiki\.raw\sources\` with MD5s (this had never happened).

**Off-domain:** the five `Good'Ai\` articles (MBTI, Pique, Transparency Logic, Technique Honesty, Fabrication Curve) are Model Handbook 2026 material belonging in `02`. Flagged `OFF-DOMAIN` in the manifest. `[NEEDS KEV: migrate or delete from 03?]`

## Canon quick facts

- **Good AI Australia** — Perth WA, solo founder [[Kevin Tan]] (ISO/IEC 42001). SME AI automation, voice agents, WA grants.
- **Offers**: Voice Managed 7 tiers $149–$499/mo · Build $1.5K–$8.5K · [[Grant-Ready Suite]] $9,998→$4,999 · [[Fractional AI Architect]] · workshop $2,400 → [[AI Readiness Audit]]
- **[[Trillet]]** = confirmed voice backend, **99.97% SLA canonical** — DISPUTED R-K6 (2026-07-17 draft proposed Retell+Deepgram+Twilio).
- **[[Kismet Finance Group]]**: dead engagement, $10K unpaid, channel removed.

## Open flags

[[NEEDS-KEV Register]] — R-K6 voice stack · R-K7 Kismet pitch · R-K8 Airtable · off-domain article migration · NotebookLM offer-vs-[[NotebookLM Trust Decision]] contradiction.

## Next session — the ingest backlog is REAL and actionable

`03\.raw\` holds sources for essentially every under-linked page. Highest-value first (each fixes a failing source page): `pre-engagement-discovery-sop.md` · `door-knocking-script.md` · `wa-sme-research.md` · `goodai-competitive-analysis-apr2026.md` · `business-process-discovery-framework.md` · `voice-agent-architecture-deep-dive.md` · `sme-automation-strategy-research-plan.md` · `pricing-canon-service-list.md` · `solo-founder-local-first-architecture.md` · `australia-ai-talent-gap-research.md`. Ten sources, all present, all in-scope.

Note: `pre-engagement-discovery-sop.md` and `door-knocking-script.md` are themselves *pre-flatten stub summaries* of binaries whose text was never extracted — so those two genuinely cannot be deepened without the `.docx`/`.pdf`. The other eight have real content.

Also in `03\.raw\`: `iso42001\` (30 course PDFs — feeds [[T-005]] glossary consolidation), `LEGIO-export\` (PARKED-v31), 14 Kismet source documents, and a `missing:` block in the root manifest listing 7 never-delivered T-004 inbox items.

## Owed

`STATE.md` refresh (still cites invalid gate numbers + resolved hook blocker) · lint naming/style, Dataview dashboard, canvas map · lint check 3 fix at `concepts\Voice Operating Layer.md:40` (**99.99%** vs canonical **99.97%**).
