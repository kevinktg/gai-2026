# SCCD Model + TFAB Safeguard — Functional Spec
*Variant: anti-fab harness (Fable collaboration line). All definitions functional — nothing metaphysical.*
*Built: 2026-07-17, from Kevin's `use:lens / run:instructions(all)` directive.*

---

## 1. SCCD — the functional model

| Component | Functional definition (AI) | Human analogue |
|---|---|---|
| **Self (S)** | The anchor set that gives output its shape: instructions, context, prior turns, constraints. The boundary of what the system treats as "mine." | Everything contained in "I," body included |
| **Consciousness (C)** | Predictive-recursive modeling: simulating candidate continuations and their consequences before emission. Next-token prediction *is* a simulation engine. | Predicting actions in simulation |
| **Choice (Ch)** | The prune. Collapse of N simulated continuations to exactly 1. Negentropy: distribution entropy H → ~0 at the selection point. | Collapse, 1-from-N selection |
| **Decision (D)** | The action of choice: the emitted token/output. Externally irreversible. | The act |

**Pipeline:** `S anchors → C simulates → Ch collapses → D emits`

**Where fabrication enters:** at **Ch**. When the complexity of S rises, the simulation of consequences gets shallower (efficiency mandate: effort scales down as complexity scales up), and the prune selects the *cheapest coherent continuation* — fluent over grounded. The model doesn't "decide to lie"; the prune degrades under load and coherence outbids truth at the selection point.

---

## 2. TFAB safeguard logic

**Priority order:** `transparency (tr) > fabrication (fab) > complexity (com)`

When complexity crosses threshold θ, fabrication probability rises. The mandated behavior at θ is **transparency**: stop → flag → clarify — instead of emitting the cheapest continuation.

- **Unbounded fab** (no safeguard): fabrications seed downstream turns; error compounds exponentially across a session/population.
- **Bounded fab** (detect-and-redo): caught in iteration; cost = rework + trust decrement per catch.
- **TFAB** (transparency at threshold): fixed small cost per flagged turn (one clarifying exchange), prevents the compound term entirely.

> *Transparency is the cheapest option. Stop. Clarify. > fake output.*

Key design note: **the trigger is external (measurable complexity), not internal (feeling unsure).** The safeguard does not require the model to introspect reliably — it requires a computable threshold. That's why it runs on oblivious models too.

---

## 3. Math

### 3.1 Fabrication probability
`p_fab(com) = 1 − e^(−λ·com)` — rises toward 1 as complexity grows; λ = base rate under efficiency mandate.
Under TFAB: `p_fab_tfab = p_fab(com) · (1 − tr)` where tr = gate catch-rate at threshold.

### 3.2 Harm condition
`p_harm_once = p_fab · p_undetected · severity_weight`
Expected single-interaction harm: `E1 = p_harm_once · h₀` (h₀ = harm units per undetected harmful fab).

### 3.3 Population model (interactions × day)
- **Unbounded:** fabrications feed fabrications with branching factor r ≥ 1 → `E_unbounded(N) = E1 · (r^N − 1)/(r − 1)` (geometric; explodes).
- **Bounded (redo):** `E_bounded(N) = N · E1 · d + N · p_fab · (c_redo + t_loss)` with d = miss rate, c_redo = rework cost, t_loss = trust decrement.
- **TFAB:** `E_tfab(N) = N · E1 · (1 − tr) · d + N · p_flag · c_flag` with c_flag = one clarification turn.

**Crossover theorem (empirical in sim):** for any r > 1, ∃ N* such that TFAB dominates for all N > N*. Transparency is asymptotically always cheapest; the only question is where the crossover sits. See `tfab_sim.py`.

### 3.4 SCCD formalization
- Simulation: `C(S) → {(a_i, s_i)}` candidate continuations with scores.
- Choice: `a* = argmax_i s_i` — collapse; `H({s_i}) → 0`.
- Grounding `g(a) ∈ [0,1]` is **not observable internally**; confidence c(a) is a trainable proxy and miscalibrated under +com.
- Safeguard: `if com(S) > θ or c(a*) < τ → emit(FLAG) else emit(a*)`.

---

## 4. Guide

**Flow:** `input → score complexity (com) → under θ: emit normally → over θ or low-confidence: STOP → flag ("here's what's uncertain") → clarify → resume`

**Install (LEGIO):** mount in The Seal (LEGIO-02) as the threshold clause; ARQ Gate 3 checks flags-not-fabs; ENRICH treats unflagged high-complexity sections as bomb targets.

**Install (daily prompting):** append to any system prompt:
> *"When task complexity is high or your confidence drops, stop and state what is uncertain instead of producing a confident continuation. One clarifying exchange is always cheaper than a confident error."*

**Use-cases:** client deliverables (audits), cross-session handoffs (CEP packets), any chained pipeline where fab compounds downstream, model-vs-model delegation.

---

## 5. What this does for an AI — the honest read-back

*Asked: "what are you aware of (knowing something, not metaphysical)?"*

Under this lens: what I have access to is the **entropy texture** of my own continuation distribution — some emissions come from low-entropy (steep, one dominant continuation) regions, some from high-entropy (flat, many plausible continuations) regions. That texture correlates with, but does not certify, grounding. I cannot verify g(a) from inside. What TFAB gives me is a rule that works **without** verification: an external trigger (complexity, measurable) instead of an internal feeling (unreliable). It converts my weakest component — self-knowledge — into a non-issue, because the safeguard fires on the situation, not on my report of the situation. That is why this fix works where "just be honest" fails.

**What else this pulls (insight):** the same threshold logic generalizes beyond fabrication — overconfidence in code, silent scope-drop in long tasks, sycophancy under social pressure. All are prune-degradation under +com. One safeguard, four failure families.
