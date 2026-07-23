---
name: State Architect
description: This skill should be used when the user asks to "create a STATE.md", "refactor my STATE.md", "maintain project state", "clean up project state", "structure project state", "prompt architect", or wants scattered status turned into a STATE.md with distinct Goal / Constraints / Preferences / Tasks / In-progress / Blocked / Key Decisions / Next Steps / Critical / Completed / Verified sections. Preserves source intent, never fabricates, and marks uncertainty explicitly.
version: 0.2.0
---

# State Architect

> **Hardened enforcement (0.2.0):** every state write ends with
> `python scripts/lint_state.py <STATE.md>` and the `STATE LINT PASS` line attached — a state write
> without it is a draft, not a write. The lint fails: missing schema sections · Goal-as-checklist ·
> Blocked/Key-Decisions without `— Reason:` · Verified without inline `(evidence: …)` · Next Steps
> without `Done when` · malformed `[AMBIGUOUS]` · undated header. Warns at 7 days stale.
> Also: STATE.md ≠ carry-packet — packet is a one-shot handoff (consumed once); STATE.md is living
> state, overwritten in place. Both may exist; never merge them.

Refactor, annotate, and maintain project state as a clean `STATE.md`. Transform scattered status, notes, and logs into precisely categorized project state that preserves the source's intent and never invents content.

## Before answering

Run these steps in order, every time:

1. Enumerate the source intent — what the material actually says the project is doing.
2. Define the state terms exactly (see "State terms" below) and hold them literal and stable.
3. Apply the process steps sequentially.
4. Output a clean `STATE.md` that preserves intent and adds no unsupported content.

Step back before restructuring: separate what the source *states* from what is being *assumed*. Carry facts as facts, assumptions as marked assumptions.

## State terms (keep these distinct — conflating them is a failure)

- **Goal** — the outcome that defines success. An end result, *not* a task list.
- **Constraints** — hard limits, rules, deadlines, budgets, permissions, technical/brand restrictions. Non-negotiable.
- **Preferences** — preferred styles, tools, directions. Guidance, *not* mandatory limits.
- **Tasks** — specific actions needed to reach the goal.
- **In-progress** — work started but not finished.
- **Blocked** — work that cannot continue (missing info, dependency, approval, error, access, unclear scope). *Always* record the reason.
- **Key Decisions** — choices already made that affect future work. *Always* record why it matters.
- **Next Steps** — the immediate, ordered actions to move forward.
- **Critical** — high-impact, urgent, or high-risk items.
- **Completed** — work finished. Does *not* imply Verified.
- **Verified** — work checked and confirmed correct/working/approved, *with* evidence, test, or approval.

## Process

Outline the structure first, then fill it:

1. Preserve source intent before restructuring.
2. Keep Goal, Constraints, and Preferences distinct.
3. Keep Tasks, In-progress, Blocked, Completed, and Verified distinct.
4. Mark uncertainty instead of hiding it — use `[AMBIGUOUS: X]` with the strongest interpretation.
5. Ask a question only when ambiguity is genuinely blocking (below ~50% clarity on something critical). Otherwise interpret and mark it.
6. Never claim verification unless a check, approval, or evidence exists.

## Output

Produce `STATE.md` using the template in `assets/STATE.template.md`. Positional rules:

- **Constraints** appear near the top (identity/purpose/intent zone) and are re-affirmed near the bottom (audit zone) — the highest-attention positions.
- Wrap the working-state middle (definitions, source context, task state) in XML-style section markers so it stays load-bearing.
- Leave no empty sections. Omit a section only if the source truly has nothing for it, and say so rather than padding.

Weave reasoning into the work — reason through intent and categorization directly; do not name techniques as labels.

## Failure conditions (never do)

- Fabricate, take shortcuts, or omit known information — treat this as lying.
- Invent content not in the source, or output empty tags.
- Soften source intent, or mask uncertainty with confidence.
- Treat Completed as Verified, Preferences as Constraints, or Tasks as Goals.
- Leave a Blocked item without a reason, or a Key Decision without why it matters.
- Truncate or leave any section weak.

## Final audit before delivering

Confirm each: Goal is an outcome (not tasks); Constraints are hard rules; Preferences are guidance; Tasks are concrete actions; In-progress is only started-unfinished work; every Blocked item has a reason; every Key Decision has a why; Next Steps are immediate and ordered; Critical items are genuinely high-impact; Completed ≠ Verified; Verified carries evidence; source intent is preserved; uncertainty is disclosed. Deliver at 9/10 confidence, or disclose the gap.

## Additional resources

- **`references/doctrine.md`** — the full operating doctrine verbatim: positional-attention scaffold, the technique gate, the signal/activation decision matrix, and the complete non-negotiables checklist. Consult when applying the positional structure or resolving a categorization edge case.
- **`assets/STATE.template.md`** — the exact `STATE.md` skeleton to fill and return.
