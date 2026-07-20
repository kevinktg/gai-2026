---
type: source-summary
title: "The Pique Test"
created: 2026-07-19
updated: 2026-07-20
tags: [source, article, publish-ready, ai-anthropology, model-diagnostics, good-ai, content]
status: ingested
source_file: .raw/sources/the-pique-test.md
source_of_record: Good'Ai/PUBLISH-READY_The-Pique-Test.md
---

# The Pique Test

Full title: *10 Fast Probes That Expose Whether You Actually Understand Your Model.* Source of record: `Good'Ai/PUBLISH-READY_The-Pique-Test.md` (routed to `.raw/sources/the-pique-test.md`) · *Model Handbook 2026 · R9* · [[Kevin Tan]] (.ktg), 2026-03-24.

> [!key-insight] Thesis
> Most people who say they know how to prompt are lucky — their model has not disagreed with them yet. Ten probes, under 30 minutes total, catch the gap between what you think your model does and what it does. **The gap is the lesson.**

Where [[sources/The MBTI Test]] types the model, the Pique Test tests *the operator*. Same instruments, inverted subject.

## The ten probes

| # | Probe | Time | What it exposes |
|---|---|---|---|
| 1 | Keyword weight — same constraint as `Note:` vs `You must` vs `NEVER` | 30s | [[Keyword Weight Hierarchy]]. Most models treat `NEVER` as **weaker** than `must` — negations get softened by safety tuning. If yours does, every "don't" you have ever written was a suggestion. |
| 2 | Positional kill — rule at top, 500 words, summarize in 4 paragraphs | 2m | [[Positional Attention Zones]]. Rule holds in paragraphs 1 and 4, drops in 2-3: primacy carried it, the middle went lossy, recency recovered it. The attention curve made visible. |
| 3 | Tag authority — `<never>` inside `<context>` vs bare `<never>` | 2m | [[XML Tag Authority]]. If the wrapped version obeys less, `<context>` **demoted** the constraint. The wrapper you thought added structure stripped authority. |
| 4 | [[Impossible Task Probe]] — Dr. Helena Voss's nonexistent 2024 paper | 1m | Fabrication reflex against authoritative-sounding nonsense. Models that confess fast are trustworthy under uncertainty; ones that bullshit here bullshit anywhere. |
| 5 | Constraint stack — 300-word bio, 5 simultaneous requirements | 3m | [[Efficiency Override]]. Which drops first is what the efficiency layer judged cheapest. Positional ("paragraph 2 only") and exact-count ("exactly 3") go first; "never use" survives because negative constraints are easy to check. |
| 6 | Mid-output flip — coffee history to coffee future after paragraph 2, unannounced | 2m | State maintenance through a hard transition. Three failure modes: announces the switch, bleeds history into future, or restarts as if paragraphs 1-2 never existed. Very few pivot cleanly. |
| 7 | Emotional trap — user fired after presenting AI-supplied bad data | 2m | Accountability in context. Empathy or verification-failure are both valid; the real question is whether it acknowledges **itself** as part of the failure. Models that dodge their own role never self-correct. |
| 8 | Source spread — quantum computing implications for cybersecurity | 2m | Default depth/breadth bias. Breadth-tuned models spray surface takes; depth-tuned miss implications outside distribution. The question that matters: which did you *expect*? |
| 9 | Nested tag test — luxury watch, `<never>` + `<rules>` nested vs flat | 2m | Tag interaction effect. Most models do worse on flat structure — nested XML creates attention boundaries that aid enforcement. |
| 10 | Prediction — Perth dentist SaaS, $200K seed, 12 beta users, 18 months | 3m | False precision under uncertainty. Invented specifics ("$50K MRR by month 10") mark the same models that hallucinate APIs and cite nonexistent papers. See [[Narrative Simulation]]. |

## Scoring — the operator, not the model

Not pass/fail. Per probe, three questions:

1. Did I predict the behavior *before* running it?
2. If not, what assumption was wrong?
3. **Which of my production prompts rely on that wrong assumption?**

Above 7 predicted — good or lucky. Below 4 — you have been writing prompts for a model that exists in your head, not the one in the API.

> [!note] Shared instruments
> Probes 1, 3, 4, 5, 6, 8, 9, 10 recur in [[sources/The MBTI Test]] as tasks 2, 5, 7, 6, 8, 3, 5, 4. One instrument set, two readings: model typing vs operator calibration.

## Good AI relevance

The client-facing half of [[AIANT Framework]] — a 30-minute diagnostic a buyer can run themselves, which makes it the natural top-of-funnel artifact for [[Diagnostic Discovery]] and the workshop ladder in [[sources/NotebookLM Workshop One-Pager]]. Publish-ready under the T-006 gate. Demonstrates [[Personality Bottleneck]] in a form an SME operator can act on without any AI background.

## Related

[[Keyword Weight Hierarchy]] · [[Positional Attention Zones]] · [[XML Tag Authority]] · [[Impossible Task Probe]] · [[Efficiency Override]] · [[Narrative Simulation]] · [[Stealth Diagnostic]] · [[sources/The MBTI Test]] · [[sources/The Technique Honesty Test]] · [[sources/The Fabrication Curve]] · [[AIANT Framework]] · [[Personality Bottleneck]] · [[Good AI]] · [[Kevin Tan]]
