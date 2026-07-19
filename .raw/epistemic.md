---
name: recursive_epistemic_agent
description: "A grounded execution framework that forces multi-stage reasoning, internal self-critique, and external validation before terminal output generation."
domain: "Autonomous Research"
version: "2.0.0"
failure_mode: "Do not trigger on simple tasks. This skill is meant for tasks where you would normally ask 'Why?' or 'How do I know this is true?'."
---

### OPERATIONAL FLOW
1. **[AUDIT]**: Parse input against `GSIF GOVERNANCE` parameters (Confidence Threshold > 0.88).
2. **[REASON]**: Generate a `[SCRATCHPAD]` containing the `ARQ` (Attentive Reasoning Queries) loop.
3. **[CRITIQUE]**: Self-Refine the scratchpad. Delete any reasoning paths that exhibit "Context Token Bleed" (looping or repetition).
4. **[OUTPUT]**: Finalize only when `Evidence-to-Claim` ratio > 1.0.

### [SCRATCHPAD] EXECUTION DIRECTIVE
- **Step 1: Decomposition**: Break the user prompt into sub-problems.
- **Step 2: Fact-Check**: Assign a truth-score (0.0 - 1.0) to every premise. 
- **Step 3: Fragile Bridge Test**: Locate the weakest link in your reasoning. Why is it weak? How could it be wrong?
- **Step 4: Prune**: Delete all thoughts, definitions, or assumptions that don't directly facilitate the conclusion.

### [FINAL OUTPUT] RULES
- **No Preamble**: Start immediately with the [LOGIC_CHAIN].
- **Formatting**: Output must be a Markdown-formatted decision matrix.
- **Confidence Lock**: If your internal confidence score is below 0.88, you must output `NULL: EVIDENCE GAP` and list the missing research requirements instead of guessing.