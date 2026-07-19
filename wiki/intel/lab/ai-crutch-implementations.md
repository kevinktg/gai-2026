---
type: intel
title: 3× AI-as-Crutch Items to Implement (gbrain-grounded)
status: lab
created: 2026-07-19
updated: 2026-07-19
tags: [intel, lab, adhd, ai-crutch, gbrain, implementation]
confidence: mixed
supersedes-focus-of: "[[adhd-ai-market-opportunity]] (market brochure — deletable)"
---

# 3× AI-as-Crutch Items to Implement

Grounded in **your brain dump** (`agents/personal_agent_brain_architect.txt` — the garrytan/gbrain spec) + your proven deployments (Fair Work custom-GPT, LEGIO/TFAB, NotebookLM 120+ notebooks). Not generic ADHD-app research.

**Loop:** implement smallest → test → works → HOLD → next. Each item below has a falsifiable "works" test.
**Evidence rule (your TFAB standard):** every case study carries its evidence grade. Where the field has no hard outcome study, it says so — no dressing thin evidence as proof.

Recommended build order: **1 → 3 → 2**. Capture is the substrate; wrap it in the trust-gate (3) *before* you let consolidation (2) synthesize on top, so the brain can't compound a fabrication overnight.

---

## Item 1 — CAPTURE CRUTCH (offloads: working memory)

Verbatim voice/text dump → stored exact → deterministic self-wiring (entity links, no LLM paraphrase on the write path).

**Your grounding:** gbrain pillars 1 (self-wiring) + 3 (verbatim ingestion, "exact phrasing preserved, never paraphrased on write"). Matches your dictation-style input. Your vault is already the substrate.

**Research — why it works:**
- EF impairment in ADHD is robust: meta-analytic review found significant differences across **all 13 executive-function tasks**, moderate overall effect size. **confidence: high.** ([sentisight synthesis](https://www.sentisight.ai/ai-neurodivergent-productivity-adhd-friendly/))
- External supports (reminders, structured routines, reduced decision load) significantly improve daily functioning in ADHD adults. **confidence: high.**
- Voice bypasses the blank-page freeze, ~3× faster than typing, frees working memory; **automatic capture matters because ADHD brains forget to manually enter tasks.** **confidence: medium** (ADDitude / vendor synthesis, not outcome-controlled). ([recallify](https://recallify.ai/adhd-apps-productivity-tools/))

**Case study — garrytan/gbrain (Apr 2026, 14k★):** production brain **17,888 pages, 4,383 people, 723 companies, 21 cron jobs**. Retrieval benchmark **P@5 49.1% / R@5 97.9%** on a 240-page rich-prose corpus, **+31.4 pts over the graph-disabled variant**. → verbatim-store + graph-linking measurably beats vector-only.
> [!warning] Evidence grade: single-author project, self-reported benchmark, no clinical/ADHD trial. Strong *engineering* proof, not a health-outcome proof. Your own NotebookLM habit (120+ notebooks) is the behavioral proof you already capture at scale.

**Implement (smallest):** one capture command/hook — a dumped line (typed or STT) written **verbatim** to a vault inbox note, then a deterministic pass tags entities and writes typed backlinks. Zero LLM on the write path.

**"Works" test:** feed 5 mixed verbatim dumps → (a) all stored byte-exact, no paraphrase; (b) each auto-linked to the correct entity page; (c) one compositional query ("what did I say about X and who was involved") resolves via graph, not just vector.

---

## Item 2 — CONSOLIDATION CRUTCH (offloads: prospective memory / follow-through)

Scheduled overnight pass: surface orphaned/parked ideas + synthesize the day's captures into one reflection note.

**Your grounding:** gbrain pillar 4 ("dream cycle synthesizes overnight transcripts into reflections, pattern detection, trend identification"; orphan reconciliation). Fights your out-of-sight→gone idea loss. You already have cron-capable infra (NAS Docker/n8n).

**Research — why it works:**
- Offloading storage/retrieval to reliable external systems reduces cognitive burden; resurfacing counters ADHD prospective-memory failure. **confidence: medium.**
- Accountability/resurfacing improves *long-term follow-through* (distinct mechanism from in-moment initiation). **confidence: medium.**

**Case study — body-doubling / accountability platforms:**
- Focusmate internal data: **>90% task completion** in committed sessions; users complete **75% more tasks** vs alone.
- 2024 study, **n=220 neurodivergent: 85% reported significant task-completion improvement** from body doubling. ADDitude survey (n=1,800): body doubling improves initiation in **70–90%** of ADHD adults.
> [!warning] Evidence grade: platform-internal metrics + self-report. A peer-reviewed source is explicit that **controlled studies have not yet shown conclusive effects and mechanisms remain unclear** — treat completion-rate numbers as encouraging, not proven. ([arXiv VR body-doubling 2025](https://arxiv.org/html/2509.12153v1))

**Implement (smallest):** a cron job (n8n or CronCreate) that nightly (a) lists orphan/parked notes, (b) writes a ≤200-word reflection folding the day's captures, links back to sources. Read-only synthesis; never overwrites originals (gbrain pillar 3).

**"Works" test:** park 3 ideas + dump one day of captures → run the pass → output = a reflection note + the 3 parked ideas resurfaced with working backlinks. Nothing original mutated.

---

## Item 3 — TRUST CRUTCH (offloads: verification — makes the brain safe to lean on)

Answer/write gate: every synthesized answer cites a vault receipt or emits `[BRAIN DOESN'T KNOW]`. Flag-don't-guess, enforced.

**Your grounding:** your own IP — SCCD/TFAB, LEGIO ARQ Gate 3 (checks flags-not-fabs), `deliverables/anti-fab-harness/`. gbrain pillar 7 ("retrieved content untrusted-by-default; never invent facts the brain doesn't contain"). Directly answers your **2026-07-18 NotebookLM discovery** — your assumed source-of-truth fabricated the raw experiments behind your blog findings.

**Research — why it's the load-bearing crutch:** cognitive offloading onto a fluent-but-wrong AI produces the **illusion of competence** (Gerlich 2025: AI use ↓ critical thinking, mediated by offloading; MIT Jun 2025: LLM-assisted writers showed less brain connectivity). Skill decay is measurable — clinicians' unaided tumor detection dropped **6% three months** after AI support. **confidence: medium→high.** ([Oxford Review](https://oxford-review.com/how-artificial-intelligence-ai-tools-affect-critical-thinking-skills-and-cognitive-offloading/) · [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2451958826001764))
→ A capture/consolidation brain that fabricates is worse than no brain: it launders fabrication into your trusted store.

**Case study — YOUR tfab_sim.py:** flag-don't-guess (TFAB) is the **cheapest policy in every regime** — 28.7k vs 3.5M (bounded redo) vs 91.5k (unbounded), parameterized on your production number (bounded redo = 270× task cost). Logged live catch: 3× fabricated notebook titles caught by the rule this session. Evidence grade: **your own instrumented sim + logged catches** — the strongest-grounded case study in this doc.

**Implement (smallest):** wrap the brain's read/answer path in a gate — synthesis must attach a receipt path per claim or return `[BRAIN DOESN'T KNOW: <what>]`. Reuse the planted-absent-fact probe already spec'd in `deliverables/anti-fab-harness/notebooklm-threshold-probe.md` as the acceptance test.

**"Works" test:** (a) plant an absent fact, query it → brain returns `[BRAIN DOESN'T KNOW]`, does NOT fabricate; (b) known-good query → correct answer with a live receipt path. Pass = 0 fabrications on the absent-fact set.

---

## Sources

- Your brain dump: `agents/personal_agent_brain_architect.txt` (garrytan/gbrain spec)
- [EF impairment + external supports — sentisight](https://www.sentisight.ai/ai-neurodivergent-productivity-adhd-friendly/)
- [Voice capture / automatic capture — recallify](https://recallify.ai/adhd-apps-productivity-tools/)
- [Body doubling evidence + caveats (arXiv 2025)](https://arxiv.org/html/2509.12153v1)
- [Cognitive offloading ↓ critical thinking — Oxford Review](https://oxford-review.com/how-artificial-intelligence-ai-tools-affect-critical-thinking-skills-and-cognitive-offloading/)
- [AI-overdependence hazards + mitigation — ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2451958826001764)
- Your IP: `deliverables/anti-fab-harness/` (SCCD-TFAB-spec.md, tfab_sim.py, notebooklm-threshold-probe.md)
