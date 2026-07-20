---
type: meta
title: Hot Cache
status: active
created: 2026-07-05
updated: 2026-07-20
tags: [meta, hot-cache]
---
# Hot Cache

Last updated: **2026-07-20 — batch 2: 5 previously-missed in-scope sources ingested; readable in-scope corpus now genuinely exhausted at 18 total**. Pages: **211 under `wiki\`** (filesystem count).

---

## Known issues — read before working

- **Crosslink gate = filesystem count, NOT `obsidian backlinks`.** Obsidian's active vault is `02\08-Model-Handbook-2026`, not 03; `obsidian backlinks` measures the wrong vault and only the desktop `.exe` is on PATH (no `backlinks` subcommand). Count inbound `[[links]]` on disk, excluding `log/hot/index/overview`. Judge an ingest by page **substance**, not the number — a `## Related` dump can clear ≥8 while carrying nothing.
- **THE INBOX IS `03\.raw\` — THE ROOT ONE (279 files).** `wiki\.raw\` was deliberately emptied. Canonical manifest = **`03\.raw\.manifest.json`** (keys `03/<file>.md`). Do not recreate `wiki\.raw\sources\`.
- **`wiki-lock.sh`, `allocate-address.sh`, `wiki-mode.py` are absent.** No locking ⇒ **ingest single-writer only**. DRAGONSCALE addresses off (no `address:` field).
- **canvas-local deleted** but removal unverified-in-effect until a session restart (in-memory hooks).
- Root pollution unchanged: `.credentials.json` + copied Claude runtime at 03 root. **Do not commit, sync, or share the root.**

## 2026-07-20 batch 2 — 5 sources ingested (single-writer)

Post-`/clear` task: ingest next ≤10 readable in-scope raw sources. **The inherited "exhausted at 13" verdict was incomplete** — it missed 5 clearly-valid un-ingested sources (verified the whole `03\.raw\` `.md` corpus against existing pages). Ingested, all past the ≥8 filesystem gate:

- **[[sources/ASAP Money Playbook Jun2026]]** (9) — cash tactics; **CONTRADICTS [[Company Canon 2026-06]]**; new [[Cash-Bridge Playbook]]
- **[[sources/Client Onboarding AI Roadmap]]** (9) — 90-day enterprise migration; new [[Automations Over AI]], [[90-Day Enterprise Migration Path]], [[Metacognitive Friction]]
- **[[sources/Client-Facing Assets]]** (8) — one-pager/services/stale-audit; new [[Stale Audit Reconciliation]]
- **[[sources/Website Discovery Questionnaire Framework]]** (8) — six-layer web intake; new [[Six-Layer Website Discovery Framework]]
- **[[sources/AI Workflow Platform Analysis]]** (8) — n8n/Dify/Langflow/Simplescraper; validates [[SME Agentic Automation Architecture]]; new entities [[Dify]]/[[Langflow]]/[[Simplescraper]], concepts [[Layered Stack Architecture]]/[[Platform Mismatch]]

17 pages created, ~19 existing pages reciprocally edited, manifest updated (`ingest-2026-07-20-batch2`, hashes verified). `.raw` untouched; nothing published/committed/synced.

## Ingest backlog — what remains (evidence-backed)

The readable in-scope pool is now **genuinely exhausted** (18 total: 13 prior + 5 this batch). Remainder in `03\.raw\`:
- **4 binary stubs — blocked on Kev:** `pre-engagement-discovery-sop`, `door-knocking-script`, `wa-sme-research`, `goodai-competitive-analysis` (.docx/.pdf text never extracted; `goodai-competitive` intel already in [[sources/Good AI Market Analysis Apr2026]] §5 — may just drop). `[NEEDS KEV]` supply originals or say drop.
- **Kismet corpus:** already ingested as individual pages (AI-MELD, Strategy Workshop, Compliance, DQ Analysis, 3CX, Agentic Validation, Phase 3, Strategic Analysis, Low-Code, + Lineage MOC). `kismet-tech-stack-overview` = self-declared duplicate of Phase 3.
- **Off-domain (do not file in 03):** AI-Anthropology/Model-Handbook (`good-ai-contract-article-ii`, `human-ai-collaboration-team-design`), prompt-tooling (`epistemic`, `refiner`, `lotus_os`, `freelance-proposal`, `professor-prompt-code`, `prompt-audit-*`, `deep-research-evaluator`, `gemini-code`, `C1-C4`, `Annex Build Record`), off-domain verticals (`perth-childrens-books`, `ktg-ai-education-platform`).
- **Binary `.zip` stubs:** `optimine-assets`, `parm-tjhungs-assets`. **Superseded dup:** `business-plan-2026-27` v1.
- **NEEDS-KEV borderline:** `good-ai-contract-article-ii` + `Annex Build Record` sit on the 03↔02 scope line — flag, don't ingest without Kev's call.

## Canon quick facts

- **Good AI Australia** — Perth WA, solo founder [[Kevin Tan]] (ISO/IEC 42001). Global/online-first; SME AI automation + voice agents.
- **Offers**: Voice Managed 7 tiers $149–$499/mo · Build $1.5K–$8.5K · [[Grant-Ready Suite]] $9,998→$4,999 · [[Fractional AI Architect]] · workshop $2,400 → [[AI Readiness Audit]]
- **[[Trillet]]** = confirmed voice backend, **99.97% SLA canonical** — DISPUTED R-K6.
- **Delivery stack** = Next.js → [[n8n]] → Gemini → MCP → GWS CLI → Supabase ([[SME Agentic Automation Architecture]]); now corroborated by [[sources/AI Workflow Platform Analysis]].
- **[[Kismet Finance Group]]**: dead engagement, $10K unpaid, channel removed.

## Open flags

[[NEEDS-KEV Register]] — R-K6 voice stack · Airtable R-K8 · off-domain article migration · **new:** cash-bridge sanction (ASAP Playbook) · client-facing contact-line/vision slots · off-domain contract/annex scope call.

## Owed

`STATE.md` refresh (still cites the invalid CLI gate + resolved hook blocker). Lint 2026-07-21 ([[lint-report-2026-07-21]]): checks 1-8 + naming + style done, dashboard refreshed, canvas present, 9/10 skipped by detection. Fixed: 3 content orphans (incl. AIANT self-link bug), purpose.md frontmatter, SLA stale line. Dead links 0, empty sections 0 (first scan's 21 were false positives), stale claims 0. Voice Operating Layer SLA RESOLVED (99.97% canonical). Only open action for Kev: 8 dupe filenames (canonical-folder call).
