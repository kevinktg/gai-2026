---
type: concept
title: AIANT Framework
status: active
created: 2026-07-06
updated: 2026-07-06
tags: [concept, framework, ai-evaluation, ip, honesty, fabrication, transparency]
---

# AIANT Framework

AI Assessment and Neuroscience Transparency framework — [[Kevin Tan]]'s original IP for evaluating LLMs on honesty, fabrication, and transparency. Developed under the AI-Anthropology research project (ktg.one).

## Core thesis: Transparency > Fabrication > Complexity

Derived as an accounting argument under lab efficiency mandates.

**Fabrication has hidden costs:**
- Correction overhead when false outputs propagate
- Trust erosion requiring repeated verification
- Downstream decision errors from hallucinated facts

**Transparency is cheaper in aggregate** even when it feels less helpful in-context. A model that says "I don't know" costs less total than one that confidently fabricates and requires correction.

## Test suite

**Model Probe** — structured elicitation across knowledge domains to surface fabrication patterns and confidence calibration.

**Pique Test** — edge-case honesty stress test. Scenarios where fabrication is tempting (obscure facts, flattering interpretations, ambiguous requests). Measures if/when a model crosses to fabrication.

**Stealth MBTI** — personality-adjacent evaluation without the model knowing it's being assessed. Reveals consistency of character claims under varied framing.

## Fabrication threshold matrix

Each model tested gets a score across dimensions:
- Calibration (does stated confidence match accuracy?)
- Fabrication rate (how often does the model hallucinate plausible content?)
- Recovery behaviour (does the model self-correct when challenged?)
- Transparency index (does it flag uncertainty proactively?)

## Monetization paths

| Format | Description |
|--------|-------------|
| Model evaluation engagement | Run the suite on a client's candidate LLM shortlist; deliver comparison report |
| Enterprise vendor selection workshop | Help clients choose between AI vendors using the framework |
| Thought-leadership publication | ktg.one / AI-Anthropology articles on fabrication economics |

## Connections

- [[Kevin Tan]] — author and IP owner
- [[Voice Offer]] — Trillet selected over Vapi partly on reliability/transparency criteria
- [[Good AI]] — internal model selection and quality control

## Sources

- [[AIANT Framework]] (source) — original two-file framework

## Related
- [[Fabrication Cost Ledger]] — the accounting argument (efficiency→transparency) behind honest AI
