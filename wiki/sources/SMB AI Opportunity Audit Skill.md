---
type: source-summary
title: "SMB AI Opportunity Audit Skill"
created: 2026-07-19
updated: 2026-07-19
tags: [source, skill, audit, methodology, good-ai, ip]
status: draft
source_file: skills/smb_ai_opportunity_audit/SKILL.md
---

# SMB AI Opportunity Audit Skill

A Claude Code skill file (`skills/smb_ai_opportunity_audit/SKILL.md`, v1.0.0, domain "AI Consulting & SMB Strategy") that codifies [[Good AI]]'s SME AI opportunity audit into a reusable, evidence-grounded pipeline. It is the **operational engine** behind the [[AI Readiness Audit]] offer — same three-phase shape, packaged as an executable system-instruction skill rather than a narrative methodology doc. The skill's own frontmatter already states its fusion role: "gap audit, a phased AI roadmap, and a decision package."

## Failure mode (explicit guardrail)

> "DO NOT use without real client source material (documents, notes, transcripts, site content). This pipeline is evidence-grounded; with no inputs it will fabricate gaps and recommendations. Also do not use for pure technical/code audits, or when the prospect has already committed to a specific build — this is a pre-sale diagnosis and roadmapping tool, not an implementation plan validator."

This is a hard scope fence: pre-sale diagnostic only, requires real client material, not a build-validation tool.

## System instruction (role)

"You are an Elite AI Opportunity Auditor for small-to-medium businesses. Your objective is to convert raw client material into a paid-consulting-grade deliverable... Every claim must be traceable to client-provided sources or explicitly flagged as an assumption or professional judgment. Direct business language only — no hype, no filler, no AI buzzword salad."

## Phase 1 — Gap Audit (Information Interrogation)

Review all client sources (documents, transcripts, financials, web content, intake notes) and identify **[[Information Silos]]** — vague, contradictory, or incomplete material regarding budget, timeline, tech stack, data quality, team capacity, and workflow pain points. Output exactly five specific questions ([[Five-Questions Rule]]) the client must answer to reach 100% project clarity. Circuit-breaker: do not proceed to Phase 2 until the questions are answered or logged as `ASSUMPTION` ([[ASSUMPTION Labeling Discipline]]).

## Phase 2 — Three-Phase AI Roadmap

See [[Three-Phase AI Roadmap]] for the full component page. Chevron sequence, never skippable: Data Hygiene → Internal Automation → External AI. Each recommendation is named to its phase with operational impact and effort level. Required client-facing framing (verbatim or near-verbatim): *"Most businesses try to jump to Phase 3 and fail. We are starting you at Phase 1 to ensure your foundation is solid."*

## Phase 3 — Client Decision Package

Two linked outputs, both strictly grounded in Phases 1–2:

- **A. [[Recommendation Memo]]** — Issue → Key evidence → Recommendation → Implementation implications → Risks and cautions.
- **B. Lean Proposal** — the same four-beat structure already captured as [[Lean Proposal Logic]] (Direct acknowledgment → Correction → Lean path → Transparency), priced in the client's local currency. This skill does not redefine that structure; it invokes it as the Phase 3B output.

## Grounding rules (cross-phase discipline)

- Source-based facts must stay visibly distinct from analytical judgment throughout the deliverable.
- Any recommendation resting on an unanswered Phase 1 question carries its `ASSUMPTION` label all the way into the final memo — see [[ASSUMPTION Labeling Discipline]].
- If client material contradicts the roadmap sequence (e.g. client demands Phase 3 first), the conflict must be named and the risk priced — never silently complied with.

## Relationship to existing IP

This skill is the productised, executable form of methodology already canonised in the wiki:

- [[AI Readiness Audit]] — the client-facing offer this skill implements; same three-phase shape (Gap Audit → Roadmap → Decision Package), first demonstrated via [[sources/Demo Audit Allied Health]]. No new offer created — this source documents the engine, not a new SKU.
- [[Diagnostic Discovery]] — sister diagnostic methodology (Traffic Light Report + G.U.A.R.D.I.A.N.S. memory); methodologically distinct but adjacent (faster, AI-native diagnostic vs this skill's document-grounded audit pipeline).
- [[Discovery Framework]] — the longer-form, 5-day consultative sibling; this skill is the compressed, single-pass version for opportunity sizing rather than full process mapping.
- [[Lean Proposal Logic]] — this skill's Phase 3B output reuses that structure directly rather than redefining it.

## Provenance

- **File:** `skills/smb_ai_opportunity_audit/SKILL.md`
- **Version:** 1.0.0
- **Domain:** AI Consulting & SMB Strategy
- **Author/owner:** [[Kevin Tan]] / [[Good AI]] (skill lives in the project's `skills/` directory alongside other operational tooling)

## Related

[[AI Readiness Audit]] · [[Diagnostic Discovery]] · [[Discovery Framework]] · [[Lean Proposal Logic]] · [[Good AI]] · [[Kevin Tan]] · [[Information Silos]] · [[Five-Questions Rule]] · [[Three-Phase AI Roadmap]] · [[Recommendation Memo]] · [[ASSUMPTION Labeling Discipline]]
