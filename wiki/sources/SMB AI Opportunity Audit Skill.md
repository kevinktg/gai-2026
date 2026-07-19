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

Source of record: `skills/smb_ai_opportunity_audit/SKILL.md` (v1.0.0) · Author: [[Kevin Tan]]

> The productised prompt-engine behind the [[AI Readiness Audit]] — fused (per the 2026-07-17 session) from Gap Audit + AI Roadmap + Memo/Lean Proposal. Converts raw client material into a paid-grade deliverable. **Evidence-grounded: its own failure_mode warns it will fabricate gaps if run with no real client inputs.**

## Pipeline

1. **Phase 1 — Gap Audit:** interrogate all client sources for [[Information Silos]] (budget, timeline, tech stack, data quality, team capacity, workflow pain). Output the [[Five Questions Rule]] — *exactly 5* questions; circuit-breaker until answered or each logged with an explicit `ASSUMPTION`.
2. **Phase 2 — [[Three-Phase AI Roadmap]]:** Data Hygiene → Internal Automation → External AI. "Most businesses try to jump to Phase 3 and fail."
3. **Phase 3 — Decision Package:** a [[Recommendation Memo]] (Issue → Evidence → Recommendation → Implementation → Risks) + a [[Lean Proposal Logic]] close.

## Grounding rules (anti-fabrication)

- Every claim traceable to client source or flagged `ASSUMPTION` / professional judgment.
- Unanswered Phase 1 question → its `ASSUMPTION` label carries into the final memo.
- If client demands Phase 3 first, **name the conflict and price the risk — do not silently comply.**

Worked demonstration: [[sources/Demo Audit Allied Health]]. Method siblings: [[Diagnostic Discovery]], [[Discovery Framework]].

## Related
[[AI Readiness Audit]] · [[Information Silos]] · [[Five Questions Rule]] · [[Three-Phase AI Roadmap]] · [[Recommendation Memo]] · [[Lean Proposal Logic]] · [[Diagnostic Discovery]] · [[Discovery Framework]] · [[Good AI]] · [[Kevin Tan]]
