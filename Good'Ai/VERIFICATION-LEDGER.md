# Publish Verification Ledger

Created 2026-07-19 after the NotebookLM fabrication find. **Rule: no article ships until its claims are classified and every E-claim has a receipt on disk (vault, not NotebookLM).**

Claim classes:
- **M** — methodology/self-contained: reader can reproduce; needs no external receipt. Shippable.
- **E** — empirical: cites an experiment result. Needs the raw transcript/output IN THE VAULT.
- **I** — intent/accusation: claims about lab motives. Unverifiable — soften to observed behavior or cut.

---

## 1. The Technique Honesty Test — ✅ SHIP after 2 edits

Audited 2026-07-19 (Claude Fable 5, full read).

| Claim | Class | Verdict |
|---|---|---|
| The test itself (table + how-to-run) | M | Clean — reader-reproducible, zero dependence on your experiment data |
| Treatment table (CoT keep, GoT remove, MoE remove…) | M/E | Framed as recommendations = fine; they invite the reader's own test |
| "assertiveness counterweights at 30% false claim rates" | E | **NO RECEIPT ON DISK. Source it or cut the number.** Only hard number in the piece |
| "purposely caused fabrication… For what else? Money. Throttled compute, degraded context silently" | I | **Soften**: intent unprovable. Keep the anger, state observed behavior ("models fabricate under load; compute got throttled") without "purposely" |

**Two edits → post today.** This is the launch unblock.

## 2. The Fabrication Curve — ⏳ audit pending (T-006)

104 lines. Title implies curve data = E-claims. Raw curve data location unknown — NotebookLM-tainted until receipts land in vault. Note: `deliverables\anti-fab-harness\tfab_sim.py` holds YOUR production number (270x redo cost, 28.7k vs 3.5M) — if the article uses those, receipts exist on disk already.

## 3. The MBTI Test — ⏳ audit pending (T-006)

213 lines. "Stealth MBTI" = AIANT component ([[AIANT Framework]]). E-claims likely reference 02-vault experiment runs — locate transcripts there, not NotebookLM.

## 4. The Pique Test — ⏳ audit pending (T-006)

178 lines. Same AIANT lineage as above.

## 5. The Transparency Logic — ⏳ audit pending (T-006)

84 lines. Contains a math block (8B × (1-(1-0.01)^(365×5))) — check whether inputs are asserted or derived; derivation = M, asserted rates = E.

---

**Raw-data hunt list** (for T-006): 02 vault (AI-anthropology experiments), old session exports, LEGIO-export\, deliverables\anti-fab-harness\. NotebookLM = quarantined as a source — anything only in NotebookLM does not count as a receipt.
