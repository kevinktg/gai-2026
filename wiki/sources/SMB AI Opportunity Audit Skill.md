---
type: source-summary
title: "SMB AI Opportunity Audit Skill"
created: 2026-07-19
updated: 2026-07-20
tags: [source, skill, methodology, audit, pre-sale, good-ai]
status: ingested
source_file: .raw/sources/smb-ai-opportunity-audit-skill.md
source_of_record: skills/smb_ai_opportunity_audit/SKILL.md
---

# SMB AI Opportunity Audit Skill

Executable skill, `version 1.0.0`, domain *AI Consulting & SMB Strategy*. Source of record: `skills/smb_ai_opportunity_audit/SKILL.md` (routed to `.raw/sources/smb-ai-opportunity-audit-skill.md`). Fused from `forge-research.csv`. This is [[Good AI]]'s pre-sale diagnostic encoded as a runnable pipeline rather than a document.

> [!key-insight] What makes it a skill and not a template
> It carries a declared **failure mode** and a **circuit-breaker**. Most prompt assets describe what to do; this one specifies where it must refuse to continue. That refusal is the product.

## Declared failure mode (from the source frontmatter)

*"DO NOT use without real client source material. This pipeline is evidence-grounded; with no inputs it will fabricate gaps and recommendations."* Also excluded: pure technical/code audits, and prospects already committed to a specific build — this is pre-sale diagnosis and roadmapping, not implementation validation.

The skill names its own fabrication risk in its metadata. That is [[sources/The Transparency Logic]] applied to tooling: the cheap wrong output here would be a confident audit of nothing, and the guard is structural rather than aspirational. Compare [[Fabrication Threshold]].

## Phase 1 — Gap audit (information interrogation)

Review all client material: documents, transcripts, financials, web content, intake notes. Identify [[Information Silos]] — where material is vague, contradictory, or incomplete across **budget, timeline, tech stack, data quality, team capacity, current workflow pain**.

Output **exactly five** questions the client must answer to reach full project clarity — the [[Five Questions Rule]]. Exactly five is the constraint: enough to close the gaps, few enough that a busy owner answers them.

**Circuit-breaker:** do not proceed to Phase 2 until the questions are answered, *or* each unanswered one is logged with an explicit working assumption labelled `ASSUMPTION`. Unresolved assumptions must carry that label all the way into the final memo. Nothing is allowed to launder itself into fact between phases.

## Phase 2 — [[Three-Phase AI Roadmap]]

Every recommendation is placed on the chevron; the client is never allowed to skip ahead.

1. **Data Hygiene** — the boring stuff that works. Clean, structured, accessible data before any AI spend.
2. **Internal Automation** — back-office wins, measurable hours saved.
3. **External AI** — client-facing, deployed only once Phases 1 and 2 are stable.

Each recommendation names its phase, expected operational impact, and rough effort. Required client-facing framing, verbatim or near: *"Most businesses try to jump to Phase 3 and fail. We are starting you at Phase 1 to ensure your foundation is solid."*

This is the sequencing spine shared with [[Discovery Framework]] and [[AI Readiness Audit]], and it is what [[sources/Demo Audit Allied Health]] instantiates against a live prospect.

## Phase 3 — Client decision package

**A. [[Recommendation Memo]]** — decision-ready, five parts: issue, key evidence, recommendation, implementation implications, risks and cautions.

**B. Lean proposal** — the [[Lean Proposal Logic]] close, priced in local currency:
- *Direct acknowledgment:* "I have reviewed your situation regarding [Task]."
- *The correction:* "While [Feature X] is popular, your current [data volume / team size / stage] does not justify the [price] implementation cost."
- *The lean path:* "We will instead deploy [Simpler Feature Y]. This achieves [percentage]% of your goal at [fraction] of the cost."
- *Transparency:* "My goal is your long-term operational efficiency, not a one-time setup fee."

Talking the client **down** in scope is the trust mechanism, and it is the same posture [[sources/Engagement Terms]] enforces contractually.

## Grounding rules

- Distinguish source-based fact from analytical judgment throughout.
- Any recommendation resting on an unanswered Phase 1 question carries its `ASSUMPTION` label into the memo.
- If client material contradicts the roadmap sequence — they demand Phase 3 first — **name the conflict and price the risk. Do not silently comply.**

That last rule is the commercial edge: the skill is designed to lose a bad-fit sale rather than book it.

## Good AI relevance

The engine under [[Diagnostic Discovery]] and the paid [[AI Readiness Audit]]; the workshop in [[sources/NotebookLM Workshop One-Pager]] credits its fee against this audit, making this the conversion step of the ladder. Direct business language only — no hype, no buzzword salad — which matches the [[Brand System]] voice rules.

## Related

[[Information Silos]] · [[Five Questions Rule]] · [[Three-Phase AI Roadmap]] · [[Recommendation Memo]] · [[Lean Proposal Logic]] · [[Discovery Framework]] · [[AI Readiness Audit]] · [[Diagnostic Discovery]] · [[Fabrication Threshold]] · [[sources/The Transparency Logic]] · [[sources/Demo Audit Allied Health]] · [[sources/Engagement Terms]] · [[sources/NotebookLM Workshop One-Pager]] · [[Brand System]] · [[Good AI]] · [[Kevin Tan]]
