---
type: decision
status: locked
decided: 2026-07-19
created: 2026-07-19
updated: 2026-07-19
tags: [decision, provenance, notebooklm, anti-fabrication]
sources: ["Kev direct account 2026-07-19"]
---
# NotebookLM Trust Decision

**Decision:** NotebookLM is demoted from source-of-truth to untrusted-synthesis **pending threshold mapping** — it was caught fabricating raw experiments (Kev, discovered 2026-07-18), but per Kev (2026-07-19) "it shouldn't be all fabricated": the task is finding the THRESHOLD where it fabricates, not writing off 120+ notebooks. Probe protocol: `deliverables\anti-fab-harness\notebooklm-threshold-probe.md`. Until a notebook's stratum tests under-threshold, nothing sourced only from it counts as evidence for publishing or canon.

**Rationale:** Kev treated NotebookLM (120+ notebooks) as the one source of truth for experiment data. The raw experiments it reported were fabricated, contaminating downstream blog findings right before launch. Same week as the [[Design System Gap]] find — same class of failure: trusted layer, no receipts underneath.

**Standing rules:**
1. Receipts live in the vault (`.raw\` or `Good'Ai\`), on disk, or they don't exist.
2. Publishing gate: every empirical claim traces to an on-disk receipt — see `Good'Ai\VERIFICATION-LEDGER.md`.
3. NotebookLM stays useful for drafting/recall — never as sole evidence.

**Alternatives considered:** Re-auditing NotebookLM notebook-by-notebook to keep it canonical — rejected; cheaper to move receipts into the vault where every claim is checkable ([[T-006]]).
