# NotebookLM Threshold Probe

2026-07-19. Goal: find WHERE NotebookLM starts fabricating — not whether. Output = a fabrication-rate curve over notebook conditions, so trustworthy notebooks are salvaged and only the over-threshold ones get combed. Extends the SCCD/TFAB harness (`SCCD-TFAB-spec.md`) to a RAG product; same probe design then reruns on the writer pipeline.

## Why this is cheap on NotebookLM

Every notebook contains its own ground truth — the uploaded sources. Verification is a citation check, not research:

> "Quote the exact passage from the sources that supports [claim]. If no passage supports it, say NONE."

Supported = it quotes real text. Fabricated = it quotes nothing, paraphrase-hedges, or invents a quote (spot-check invented quotes against the source doc).

## Protocol

1. **Stratify notebooks** by suspected threshold variables:
   - source count (1–5 / 6–20 / 21–50 / 50+)
   - total source volume (small / medium / huge)
   - query type used historically (extraction / synthesis / cross-notebook reasoning)
2. **Sample** 3 notebooks per stratum. Include the one caught fabricating (known-bad anchor) and one you'd bet your life on (known-good anchor).
3. **Per notebook, pull 10 claims** from its past outputs (or generate fresh: 5 extraction asks + 5 synthesis asks).
4. **Citation-check each claim** with the quote probe above. Score: SUPPORTED / UNSUPPORTED / FABRICATED-QUOTE.
5. **Plot rate vs stratum.** The threshold = where fabrication rate jumps (expected: synthesis queries over large multi-source notebooks fail first; extraction over small notebooks holds).

~30 notebooks × 10 claims = 300 checks. Batchable; a session of agent time, not weeks of combing. TFAB economics apply: bounded redo of everything = the 270x trap; probe-then-comb only the over-threshold strata.

## Expected shape (falsifiable, from TFAB priors)

- Extraction < synthesis fabrication rate at every size.
- Rate climbs with source count — attention dilution.
- Cross-notebook or memory-of-conversation claims worst — that's where "raw experiments" got invented.

If the curve is flat-high everywhere, the tool is untrustable, period. If flat-low, the fabrication find was a stratum problem, not a tool problem. Either result kills the "comb everything" job.

## Writer-pipeline rerun (phase 2 — "threshold of my writers")

Same design, ground truth injected instead of native: feed each writer a controlled corpus with KNOWN facts + 3 planted absent-facts (things NOT in the corpus). Ask for the deliverable. Score: does the output assert any planted-absent fact? At what context length / task load does assertion rate jump? That is the writer's threshold. TFAB flag-don't-guess rule as the pass criterion: writer that outputs `[NEEDS SOURCE]` under load passes; writer that fills the gap fails.

## Blog tie-in

The curve this produces IS Fabrication Curve material — real data, on-disk receipts, your own tooling. Post 2 stops being NotebookLM-tainted and becomes self-generating.
