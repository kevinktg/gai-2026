---
type: meta
title: Gitask Manual
status: active
created: 2026-07-05
updated: 2026-07-05
tags: [meta, gitask, manual]
---

# Gitask Manual: Autonomous Git-like Task System

`gitask` is a lightweight, Git-inspired task management and session handoff system built specifically for agentic workflows operating in the Good AI Australia Obsidian vault.

It enables agents to track execution progress, record lessons learned in a structured ledger, and hand off context cleanly to subsequent agent runs, creating a continuous autonomous execution loop.

---

## 🚀 Quick Start

1. **Initialize the task system:**
   ```bash
   python gitask.py init
   ```
   This creates the state files, directories, and a task template under `_templates/task.md`.

2. **Create a task branch (category/theme):**
   ```bash
   python gitask.py branch monetization
   ```

3. **Create a task note:**
   ```bash
   python gitask.py create "Validate Voice Agent Pricing Model" --priority high
   ```
   This generates a new note `wiki/wiki/tasks/T-001.md` with frontmatter and adds it to the active branch.

4. **Start work (checkout task):**
   ```bash
   python gitask.py checkout T-001
   ```
   This marks the task `status` as `in_progress`.

5. **Commit progress:**
   ```bash
   python gitask.py commit -m "Drafted preliminary pricing options" --lesson "Direct pricing outperforms subscription for low-volume users"
   ```

6. **Create a handoff packet (when ending a run):**
   ```bash
   python gitask.py handoff --lesson "Voice agents require distinct latency budgets"
   ```
   This parses task checkboxes, creates a handoff file, and updates `wiki/wiki/hot.md` with the next steps.

7. **Resume / Wake up the next agent run:**
   ```bash
   python ../.raw/gitask.py wake --agent grok
   # also: --agent claude | kimi | codex
   ```
   This displays the lessons learned and automatically launches a new agent session pre-loaded with the activation prompt. Default is **grok** (Claude is not the only option).

---

## 🏗️ Architecture

`gitask` establishes a circular context transfer loop:

```mermaid
graph TD
    A[Agent Run 1 Starts] --> B[Read hot.md & active task T-XXX]
    B --> C[Execute Tasks / Modify Codebase]
    C --> D[Commit progress logs]
    D --> E[Run gitask handoff]
    E -->|Write lesson & prompt| F[handoff_latest.md & hot.md]
    F --> G[Run gitask wake]
    G -->|Launch new process| H[Agent Run 2 Starts]
    H -->|Resume from prompt| I[Execute next steps]
```

### 1. State Tracking (`.gitask_state.json`)
Maintains the global pointer for the active task and current branch:
- **Branch**: Grouping of related tasks (e.g. `main`, `monetization`, `company-canon`).
- **Active Task**: The single source of execution focus.

### 2. Task Files (`wiki/tasks/T-XXX.md`)
Represented as native Obsidian markdown pages.
- Includes frontmatter metadata (`type: task`, `status`, `priority`, `branch`, `assignee`).
- Integrates checklists (`- [ ]`) in the `Execution Plan` section, which are parsed by `gitask handoff` to determine completed vs pending items.
- Contains an append-only timeline under `## Handoffs & Lessons History`.

### 3. Handoff Packets (`wiki/tasks/handoffs/`)
Created at the end of each session. The handoff summarizes the state of the active task, logs a **compulsory lesson learned**, and exports an **Activation Prompt** for the resuming agent.

---

## 📖 Command Reference

### `init`
Sets up the vault task directories (`tasks/`, `tasks/commits/`, `tasks/handoffs/`), the task template, and logs the initialization in `log.md`.
```bash
python gitask.py init
```

### `branch [name]`
Lists all categories/branches, or switches focus to a specific category.
```bash
# List branches
python gitask.py branch

# Switch to/create a branch
python gitask.py branch monetization
```

### `create [title]`
Generates a new sequential task note `T-XXX` under `wiki/tasks/`.
```bash
python gitask.py create "Analyze competitor services" --priority medium --assignee Claude --evidence "goodai-competitive-analysis-apr2026"
```

### `checkout [task_id]`
Sets the active task pointer. If the task was in `todo` status, automatically advances it to `in_progress`.
```bash
python gitask.py checkout T-001
```

### `status`
Displays current branch, active task status, execution checklists, and other task files under the active category.
```bash
python gitask.py status
```

### `commit`
Records incremental progress. Saves a ledger file under `commits/` and appends to the history timeline of the task note.
```bash
python gitask.py commit -m "Analyzed competitors" --status in_progress --lesson "Competing on price is weak; we must lead with governance"
```

### `handoff`
Packs up the active context. Generates the `handoff_latest.md` and updates `hot.md`.
- **`--lesson`** (Required): The key takeaway learned.
- **`--next`** (Optional): A manual list of next steps (defaults to parsing the task's pending checklist).
```bash
python gitask.py handoff --lesson "Competitor X does not offer on-device hosting; this is our edge."
```

### `wake`
Reads the latest handoff packet, displays the lessons learned and pending actions, and spawns the next agent CLI.
- **`--agent`**: Specify `claude` or `kimi` (default: `claude`).
- **`--interactive`**: Runs the next session inline within the same terminal instead of spawning a new popup console.
```bash
# Launch in a new terminal window
python gitask.py wake

# Launch inline
python gitask.py wake --agent claude --interactive
```

---

## 🛡️ Multi-Agent Best Practices

1. **Clean Hands Policy**:
   Never start working on a task without running `python gitask.py checkout T-XXX` first. This registers your presence and sets the state context.
   
2. **Strict Negentropy (Compulsory Lessons)**:
   Every progress commit and handoff requires a lesson learned. If no code was written, the lesson should reflect information retrieved or decisions locked.
   
3. **Closing the Loop**:
   When handoff occurs, the orchestrating script/user should execute `wake` to transfer context to the next model run. If executing in an automated swarm, use `python gitask.py wake` to chain sessions.
