#!/usr/bin/env python3
import os
import sys
import json
import re
import datetime
import subprocess
import argparse
from pathlib import Path
import yaml

# Force Windows console to support UTF-8 encoding
if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
if hasattr(sys.stderr, 'reconfigure'):
    try:
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.markdown import Markdown
from rich.text import Text
from rich.markup import escape

# Initialize rich console
console = Console()

# Resolve Paths — post-flatten 2026-07-19: knowledge layer lives in 03/wiki (not wiki/wiki).
# Script lives at 03/.raw/gitask.py → project root is parent of .raw.
SCRIPT_DIR = Path(__file__).parent.resolve()
PROJECT_ROOT = SCRIPT_DIR.parent
WIKI_DIR = PROJECT_ROOT / "wiki"
# Back-compat alias (older call sites / docs may say VAULT_DIR)
VAULT_DIR = WIKI_DIR
TASKS_DIR = WIKI_DIR / "tasks"
COMMITS_DIR = TASKS_DIR / "commits"
HANDOFFS_DIR = TASKS_DIR / "handoffs"
STATE_FILE = TASKS_DIR / ".gitask_state.json"
LOG_FILE = WIKI_DIR / "log.md"
INDEX_FILE = WIKI_DIR / "index.md"
HOT_FILE = WIKI_DIR / "hot.md"
TEMPLATES_DIR = WIKI_DIR / "_templates"
TASK_TEMPLATE = TEMPLATES_DIR / "task.md"

def get_current_agent():
    """Detect the current running agent (multi-harness; Claude is not the default owner)."""
    # Explicit override (any harness)
    if os.environ.get("GITASK_AGENT"):
        return os.environ["GITASK_AGENT"]
    if os.environ.get("CLAUDE_CODE_AGENT"):
        return os.environ["CLAUDE_CODE_AGENT"]
    # Product / harness env fingerprints
    if os.environ.get("GROK_SESSION") or os.environ.get("XAI_GROK") or "GROK" in os.environ.get("TERM_PROGRAM", "").upper():
        return "Grok"
    # Process-name heuristics (best-effort on Windows)
    try:
        import psutil  # optional
        proc = psutil.Process(os.getpid())
        for p in [proc] + list(proc.parents()):
            name = (p.name() or "").lower()
            if "grok" in name:
                return "Grok"
            if "claude" in name:
                return "Claude Code"
            if "kimi" in name:
                return "Kimi"
            if "codex" in name:
                return "Codex"
    except Exception:
        pass
    # argv / parent command line (Windows-friendly without psutil)
    cmdline = " ".join(sys.argv).lower()
    if "grok" in cmdline:
        return "Grok"
    env_blob = " ".join(f"{k}={v}" for k, v in os.environ.items() if any(
        x in k.upper() for x in ("GROK", "CLAUDE", "KIMI", "CODEX", "CURSOR", "GEMINI")
    )).lower()
    if "grok" in env_blob or "xai" in env_blob:
        return "Grok"
    if "claude" in env_blob:
        return "Claude Code"
    if "kimi" in env_blob:
        return "Kimi"
    if "codex" in env_blob:
        return "Codex"
    return "agent"

def read_markdown_file(path):
    """Read frontmatter and body from a markdown file."""
    if not os.path.exists(path):
        return {}, ""
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Match YAML frontmatter
    match = re.match(r'^---\r?\n(.*?)\r?\n---\r?\n(.*)', content, re.DOTALL)
    if match:
        frontmatter_str = match.group(1)
        body = match.group(2)
        try:
            frontmatter = yaml.safe_load(frontmatter_str)
        except Exception as e:
            frontmatter = {}
        return frontmatter, body
    return {}, content

def write_markdown_file(path, frontmatter, body):
    """Write frontmatter and body to a markdown file."""
    frontmatter_str = yaml.safe_dump(frontmatter, default_flow_style=False, sort_keys=False)
    content = f"---\n{frontmatter_str}---\n{body}"
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

def append_to_vault_log(op, title):
    """Append operation to wiki/log.md at the top (under # Log)."""
    if not LOG_FILE.exists():
        # Create empty log file if it doesn't exist
        with open(LOG_FILE, 'w', encoding='utf-8') as f:
            f.write("# Log\n\n")
            
    with open(LOG_FILE, 'r', encoding='utf-8') as f:
        content = f.read()
        
    date_str = datetime.datetime.now().strftime("%Y-%m-%d")
    agent = get_current_agent()
    new_entry = f"## [{date_str}] gitask:{op} | {title} (op by: {agent})\n\n"
    
    # Insert new entry right under '# Log' or at the top
    if "# Log" in content:
        updated_content = content.replace("# Log\n\n", f"# Log\n\n{new_entry}")
        # In case there's no trailing newline after # Log
        if updated_content == content:
            updated_content = content.replace("# Log\n", f"# Log\n\n{new_entry}")
    else:
        updated_content = new_entry + content
        
    with open(LOG_FILE, 'w', encoding='utf-8') as f:
        f.write(updated_content)

def update_index_file():
    """Scan all tasks and update the ## Tasks section in wiki/index.md."""
    if not INDEX_FILE.exists():
        console.print(f"[yellow]Warning: index.md not found at {INDEX_FILE}. Skipping index update.[/yellow]")
        return
        
    # Find all tasks
    tasks = []
    if TASKS_DIR.exists():
        for filename in os.listdir(TASKS_DIR):
            if filename.startswith('T-') and filename.endswith('.md'):
                task_path = TASKS_DIR / filename
                fm, _ = read_markdown_file(task_path)
                if fm:
                    tasks.append({
                        'id': fm.get('id', filename.replace('.md', '')),
                        'title': fm.get('title', 'Untitled'),
                        'status': fm.get('status', 'todo'),
                        'branch': fm.get('branch', 'main')
                    })
    
    tasks.sort(key=lambda x: x['id'])
    
    task_lines = ["## Tasks (gitask)\n\n", "- [[gitask]]: Gitask Manual & System Guide\n"]
    if not tasks:
        task_lines.append("- _(no tasks created yet)_\n")
    else:
        for t in tasks:
            task_lines.append(f"- [[{t['id']}]]: {t['title']} (status: **{t['status']}**, branch: `{t['branch']}`)\n")
    task_lines.append("\n")
    new_section = "".join(task_lines)
    
    with open(INDEX_FILE, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Check if ## Tasks (gitask) already exists in index.md
    pattern = r'(## Tasks \(gitask\)\n.*?(?=\n## |\Z))'
    if re.search(r'## Tasks \(gitask\)', content):
        content = re.sub(pattern, new_section, content, flags=re.DOTALL)
    else:
        # Append to the end
        content = content.strip() + "\n\n" + new_section
        
    with open(INDEX_FILE, 'w', encoding='utf-8') as f:
        f.write(content)

def parse_execution_plan(body):
    """Parse task markdown body to extract completed and pending check items."""
    completed = []
    pending = []
    
    lines = body.split('\n')
    in_plan = False
    for line in lines:
        stripped = line.strip()
        if stripped.startswith('## Execution Plan') or stripped.startswith('## Goal') or stripped.startswith('## Subtasks'):
            in_plan = True
            continue
        elif stripped.startswith('##') and in_plan:
            in_plan = False
            
        if in_plan:
            match = re.match(r'^\s*-\s*\[([ xX])\]\s*(.*)', line)
            if match:
                checked = match.group(1).lower() == 'x'
                item = match.group(2).strip()
                if checked:
                    completed.append(item)
                else:
                    pending.append(item)
    return completed, pending

def load_state():
    """Load gitask state."""
    if not STATE_FILE.exists():
        return {
            "current_branch": "main",
            "active_task_id": None,
            "last_handoff_id": None,
            "branches": {
                "main": []
            }
        }
    with open(STATE_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_state(state):
    """Save gitask state."""
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(STATE_FILE, 'w', encoding='utf-8') as f:
        json.dump(state, f, indent=2)

def cmd_init(args):
    """Initialize the task system."""
    console.print(Panel("[bold cyan]Initializing Gitask Task System...[/bold cyan]", expand=False))
    
    # Create directories
    TASKS_DIR.mkdir(parents=True, exist_ok=True)
    COMMITS_DIR.mkdir(parents=True, exist_ok=True)
    HANDOFFS_DIR.mkdir(parents=True, exist_ok=True)
    TEMPLATES_DIR.mkdir(parents=True, exist_ok=True)
    
    # Write default task template if missing
    if not TASK_TEMPLATE.exists():
        template_content = """---
type: task
id: T-000
title: "Template Task"
status: todo            # todo | in_progress | blocked | done
priority: medium        # low | medium | high
branch: main            # the branch/theme this task belongs to
assignee: Gemini        # who is running this task
evidence: []            # [[wikilinks]] to decisions, monetization, etc.
tags: [task]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# T-000: [Task title]

## Goal
[One sentence goal]

## Execution Plan
- [ ] Subtask 1

## Handoffs & Lessons History
- **YYYY-MM-DD**: Initialized.
"""
        with open(TASK_TEMPLATE, 'w', encoding='utf-8') as f:
            f.write(template_content)
        console.print(f"[green]Created task template at {TASK_TEMPLATE}[/green]")
        
    state = load_state()
    save_state(state)
    
    append_to_vault_log("init", "gitask system initialized in Obsidian vault")
    update_index_file()
    
    console.print("[bold green]Success: Gitask task system initialized successfully![/bold green]")
    console.print(f"Vault: [magenta]{VAULT_DIR}[/magenta]")
    console.print(f"Tasks folder: [magenta]{TASKS_DIR}[/magenta]")

def cmd_branch(args):
    """Manage branches (task categories/themes)."""
    state = load_state()
    
    if not args.name:
        # List branches
        table = Table(title="Gitask Branches")
        table.add_column("Branch", style="cyan")
        table.add_column("Tasks Count", style="magenta")
        table.add_column("Active", style="green")
        
        for br, tasks in state.get('branches', {}).items():
            is_active = "*" if br == state['current_branch'] else ""
            table.add_row(br, str(len(tasks)), is_active)
        console.print(table)
        return
        
    # Switch/create branch
    branch_name = args.name
    branches = state.setdefault('branches', {})
    
    if branch_name not in branches:
        branches[branch_name] = []
        console.print(f"[green]Created new branch '{branch_name}'[/green]")
        
    state['current_branch'] = branch_name
    save_state(state)
    console.print(f"[bold green]Switched to branch '{branch_name}'[/bold green]")
    append_to_vault_log("branch", f"switched to branch {branch_name}")

def cmd_create(args):
    """Create a new task."""
    state = load_state()
    branch = state['current_branch']
    
    # Generate Task ID (T-001, T-002, etc.)
    max_id = 0
    if TASKS_DIR.exists():
        for filename in os.listdir(TASKS_DIR):
            match = re.match(r'^T-(\d+)\.md$', filename)
            if match:
                max_id = max(max_id, int(match.group(1)))
                
    new_id_num = max_id + 1
    task_id = f"T-{new_id_num:03d}"
    task_file = TASKS_DIR / f"{task_id}.md"
    
    date_str = datetime.datetime.now().strftime("%Y-%m-%d")
    agent = get_current_agent()
    
    # Parse evidence links
    evidence_links = []
    if args.evidence:
        for ev in args.evidence.split(','):
            ev = ev.strip()
            if ev:
                if not ev.startswith('[['):
                    ev = f"[[{ev}]]"
                evidence_links.append(ev)
                
    frontmatter = {
        "type": "task",
        "id": task_id,
        "title": args.title,
        "status": "todo",
        "priority": args.priority,
        "branch": branch,
        "assignee": args.assignee or agent,
        "evidence": evidence_links,
        "tags": ["task"],
        "created": date_str,
        "updated": date_str
    }
    
    body = f"""# {task_id}: {args.title}

## Goal
[Describe the task's final objective here]

## Execution Plan
- [ ] Initial task setup and research
- [ ] Task execution steps
- [ ] Verification of outcomes

## Handoffs & Lessons History
- **{date_str}**: Task created by {agent} on branch `{branch}`.
"""
    
    write_markdown_file(task_file, frontmatter, body)
    
    # Update state
    state.setdefault('branches', {}).setdefault(branch, []).append(task_id)
    # Automatically checkout
    state['active_task_id'] = task_id
    save_state(state)
    
    # Update logs and indexes
    append_to_vault_log("create", f"created and checked out task {task_id}: {args.title}")
    update_index_file()
    
    console.print(f"[bold green]Success: Task {task_id} created and checked out![/bold green]")
    console.print(f"Task note: [magenta]{task_file}[/magenta]")

def cmd_checkout(args):
    """Checkout a task to make it active."""
    state = load_state()
    task_id = args.task_id.upper()
    task_file = TASKS_DIR / f"{task_id}.md"
    
    if not task_file.exists():
        console.print(f"[red]Error: Task file for {task_id} does not exist.[/red]")
        sys.exit(1)
        
    fm, body = read_markdown_file(task_file)
    
    # Switch status to in_progress if it was todo
    status_changed = False
    if fm.get('status') == 'todo':
        fm['status'] = 'in_progress'
        fm['updated'] = datetime.datetime.now().strftime("%Y-%m-%d")
        write_markdown_file(task_file, fm, body)
        status_changed = True
        
    state['active_task_id'] = task_id
    # Sync branch to task branch
    task_branch = fm.get('branch', 'main')
    state['current_branch'] = task_branch
    save_state(state)
    
    append_to_vault_log("checkout", f"checked out task {task_id}" + (" (status updated to in_progress)" if status_changed else ""))
    update_index_file()
    
    console.print(f"[bold green]Success: Active task set to {task_id} ({fm.get('title')})[/bold green]")
    console.print(f"Current Branch: `{task_branch}` | Status: **{fm.get('status')}**")

def cmd_status(args):
    """Show current status of the task system."""
    state = load_state()
    console.print(Panel(f"[bold cyan]Gitask status (Branch: {state['current_branch']})[/bold cyan]", expand=False))
    
    active_task_id = state.get('active_task_id')
    if active_task_id:
        task_file = TASKS_DIR / f"{active_task_id}.md"
        if task_file.exists():
            fm, body = read_markdown_file(task_file)
            completed, pending = parse_execution_plan(body)
            
            task_panel_str = f"[bold yellow]{active_task_id} : {fm.get('title')}[/bold yellow]\n"
            task_panel_str += f"Status: [cyan]{fm.get('status')}[/cyan] | Priority: [cyan]{fm.get('priority')}[/cyan] | Assignee: [cyan]{fm.get('assignee')}[/cyan]\n"
            task_panel_str += f"Created: {fm.get('created')} | Updated: {fm.get('updated')}\n\n"
            task_panel_str += "[bold underline]Execution Checklist:[/bold underline]\n"
            for item in completed:
                task_panel_str += f"  [green]\\[x] {item}[/green]\n"
            for item in pending:
                task_panel_str += f"  [red]\\[ ] {item}[/red]\n"
            if not completed and not pending:
                task_panel_str += "  _(No checklist items found in Goals/Execution Plan)_"
                
            console.print(Panel(task_panel_str, title="Active Checked-Out Task", style="cyan"))
        else:
            console.print(f"[yellow]Active task is set to {active_task_id} in state, but the file was not found.[/yellow]")
    else:
        console.print("[yellow]No active task checked out. Use `python gitask.py checkout <id>` to start work.[/yellow]")
        
    # List other tasks on current branch
    branch_tasks = []
    if TASKS_DIR.exists():
        for filename in os.listdir(TASKS_DIR):
            if filename.startswith('T-') and filename.endswith('.md'):
                fm, _ = read_markdown_file(TASKS_DIR / filename)
                if fm and fm.get('branch') == state['current_branch']:
                    branch_tasks.append(fm)
                    
    if branch_tasks:
        table = Table(title=f"All Tasks on Branch: '{state['current_branch']}'")
        table.add_column("ID", style="cyan")
        table.add_column("Title", style="white")
        table.add_column("Status", style="magenta")
        table.add_column("Priority", style="yellow")
        table.add_column("Active?", style="green")
        
        for t in sorted(branch_tasks, key=lambda x: x['id']):
            is_active = "[green]*[/green]" if t['id'] == active_task_id else ""
            table.add_row(t['id'], t['title'], t['status'], t['priority'], is_active)
        console.print(table)
    else:
        console.print(f"No tasks found on branch '{state['current_branch']}'.")

def cmd_commit(args):
    """Commit progress log for active task."""
    state = load_state()
    active_task_id = state.get('active_task_id')
    
    if not active_task_id:
        console.print("[red]Error: No active task checked out. Checkout a task first.[/red]")
        sys.exit(1)
        
    task_file = TASKS_DIR / f"{active_task_id}.md"
    if not task_file.exists():
        console.print(f"[red]Error: Task file {task_file} not found.[/red]")
        sys.exit(1)
        
    fm, body = read_markdown_file(task_file)
    
    now = datetime.datetime.now()
    timestamp_str = now.strftime("%Y-%m-%d %H:%M")
    file_timestamp = now.strftime("%Y%m%d_%H%M%S")
    agent = get_current_agent()
    
    # Update status if specified
    old_status = fm.get('status')
    new_status = args.status or old_status
    fm['status'] = new_status
    fm['updated'] = now.strftime("%Y-%m-%d")
    
    # Construct progress entry
    progress_entry = f"- **{timestamp_str}** (status: `{new_status}`): {args.message} (op by: {agent})\n"
    if args.lesson:
        progress_entry += f"  - *Lesson Learnt:* {args.lesson}\n"
        
    # Append to Handoffs & Lessons History section in task file
    pattern = r'(## Handoffs & Lessons History\n)'
    if re.search(pattern, body):
        body = re.sub(pattern, f"\\1{progress_entry}", body)
    else:
        body += f"\n\n## Handoffs & Lessons History\n{progress_entry}"
        
    write_markdown_file(task_file, fm, body)
    
    # Write commit record file
    commit_file = COMMITS_DIR / f"commit_{file_timestamp}.md"
    commit_fm = {
        "type": "commit",
        "task": f"[[{active_task_id}]]",
        "message": args.message,
        "status": new_status,
        "lesson": args.lesson or "",
        "date": now.strftime("%Y-%m-%d %H:%M:%S"),
        "author": agent
    }
    commit_body = f"""# Progress Commit for [[{active_task_id}]]

**Message**: {args.message}
**Status**: {new_status} (changed from: {old_status})
**Author**: {agent}

## Details
{args.message}

"""
    if args.lesson:
        commit_body += f"\n## 💡 Lesson Learnt\n> {args.lesson}\n"
        
    write_markdown_file(commit_file, commit_fm, commit_body)
    
    # Append to log.md
    append_to_vault_log("commit", f"{active_task_id} progress: {args.message}")
    update_index_file()
    
    console.print(f"[bold green]Success: Progress committed to {active_task_id}![/bold green]")
    console.print(f"Commit file saved at [magenta]{commit_file}[/magenta]")

def cmd_handoff(args):
    """Create a handoff packet and log lessons learned for the next agent."""
    state = load_state()
    active_task_id = state.get('active_task_id')
    
    if not active_task_id:
        console.print("[red]Error: No active task checked out to hand off.[/red]")
        sys.exit(1)
        
    task_file = TASKS_DIR / f"{active_task_id}.md"
    fm, body = read_markdown_file(task_file)
    
    completed_items, pending_items = parse_execution_plan(body)
    
    now = datetime.datetime.now()
    timestamp_str = now.strftime("%Y-%m-%d %H:%M:%S")
    file_timestamp = now.strftime("%Y%m%d_%H%M%S")
    agent = get_current_agent()
    
    lesson = args.lesson
    next_actions = args.next or ""
    
    if not next_actions and pending_items:
        next_actions = "\n".join([f"- {item}" for item in pending_items])
    elif not next_actions:
        next_actions = "- Please review task goals and verify accomplishments."
        
    # Formulate next steps numbered list for activation prompt
    next_steps_numbered = ""
    lines = next_actions.split('\n')
    idx = 1
    for line in lines:
        stripped = line.strip().lstrip('-*').strip()
        if stripped:
            next_steps_numbered += f"{idx}. {stripped}\n"
            idx += 1
            
    # Compile Handoff Packet content
    handoff_fm = {
        "type": "handoff",
        "task": f"[[{active_task_id}]]",
        "branch": fm.get('branch', 'main'),
        "date": timestamp_str,
        "author": agent,
        "lesson": lesson,
        "tags": ["handoff"]
    }
    
    handoff_body = f"""# Handoff Packet: [[{active_task_id}]]

## 💡 Lesson Learnt
> {lesson}

## 📋 Handoff Status
- **Active Task**: [[{active_task_id}]]: {fm.get('title')}
- **Branch**: `{fm.get('branch', 'main')}`
- **Completed Work**:
"""
    if completed_items:
        for item in completed_items:
            handoff_body += f"  - [x] {item}\n"
    else:
        handoff_body += "  - _No checklist items marked completed yet._\n"
        
    handoff_body += "- **Pending Work**:\n"
    if pending_items:
        for item in pending_items:
            handoff_body += f"  - [ ] {item}\n"
    else:
        handoff_body += "  - _No pending checklist items._\n"
        
    handoff_body += f"""
## 🚀 Next Steps
{next_actions}

## ⚡ Activation Prompt
```text
I am resuming work on [[{active_task_id}]] (branch: {fm.get('branch', 'main')}).

Lesson Learnt in previous run:
{lesson}

Immediate Next Steps:
{next_steps_numbered}
Please read the full handoff at [[handoff_latest]] and resume progress on the active task immediately.
```
"""
    
    # Save timestamped handoff file
    handoff_file = HANDOFFS_DIR / f"handoff_{file_timestamp}.md"
    write_markdown_file(handoff_file, handoff_fm, handoff_body)
    
    # Save/Overwrite latest handoff file
    latest_handoff_file = HANDOFFS_DIR / "handoff_latest.md"
    write_markdown_file(latest_handoff_file, handoff_fm, handoff_body)
    
    # Update active task note's Handoff History
    history_entry = f"- **{now.strftime('%Y-%m-%d %H:%M')} HANDOFF** (op by: {agent})\n"
    history_entry += f"  - *Lesson Learnt:* {lesson}\n"
    history_entry += f"  - *Next Steps:* {next_actions.strip()}\n"
    
    pattern = r'(## Handoffs & Lessons History\n)'
    if re.search(pattern, body):
        body = re.sub(pattern, f"\\1{history_entry}", body)
    else:
        body += f"\n\n## Handoffs & Lessons History\n{history_entry}"
        
    fm['updated'] = now.strftime("%Y-%m-%d")
    write_markdown_file(task_file, fm, body)
    
    # Update state
    state['last_handoff_id'] = f"handoff_{file_timestamp}"
    save_state(state)
    
    # Update hot.md and log.md
    update_hot_cache(active_task_id, fm.get('title'), lesson, next_actions)
    append_to_vault_log("handoff", f"handoff created for {active_task_id} with lesson: {lesson[:60]}")
    update_index_file()
    
    console.print(Panel(f"[bold green]Success: Handoff packet created successfully![/bold green]\n\n"
                        f"Latest handoff saved to: [magenta]{latest_handoff_file}[/magenta]\n"
                        f"Task page \\[{active_task_id}\\] updated with the history logs.\n"
                        f"Hot cache \\[hot.md\\] refreshed with next steps.", 
                        title="Gitask Handoff Created", expand=False))

def update_hot_cache(task_id, task_title, lesson, next_steps):
    """Write direct, contextual info into hot.md vault file."""
    date_str = datetime.datetime.now().strftime("%Y-%m-%d")
    
    # Read the current hot.md to preserve other elements if possible
    # Or rebuild it clean based on standard template
    content = f"""---
type: meta
title: "Hot Cache"
updated: {datetime.datetime.now().isoformat()}
---

# Recent Context

## Last Updated
{date_str}. Task handoff occurred for [[{task_id}]].

## Key Recent Facts
- Purpose: Good AI Australia canon — company docs + monetization ideas.
- Active Task: [[{task_id}]]: {task_title}
- Last Lesson Learnt: {lesson}

## Recent Changes
- Created handoff for [[{task_id}]] with lesson: "{lesson[:100]}..."

## Active Threads
- Handing off [[{task_id}]]. Next steps to execute:
{next_steps}
"""
    with open(HOT_FILE, 'w', encoding='utf-8') as f:
        f.write(content)

def cmd_wake(args):
    """Wake up the next agent session, presenting lessons and executing CLI."""
    latest_handoff_file = HANDOFFS_DIR / "handoff_latest.md"
    if not latest_handoff_file.exists():
        console.print("[red]Error: No latest handoff file found at tasks/handoffs/handoff_latest.md.[/red]")
        sys.exit(1)
        
    fm, body = read_markdown_file(latest_handoff_file)
    
    # Extract activation prompt
    match = re.search(r'## ⚡ Activation Prompt\n```text\n(.*?)\n```', body, re.DOTALL)
    if not match:
        console.print("[red]Error: Activation Prompt section not found in latest handoff.[/red]")
        sys.exit(1)
        
    activation_prompt = match.group(1)
    
    console.print(Panel(
        f"[bold yellow]💡 Lesson Learnt from Previous Run:[/bold yellow]\n"
        f"[italic white]{escape(str(fm.get('lesson', 'No lesson logged')))}[/italic white]\n\n"
        f"[bold cyan]📋 Task context:[/bold cyan] {escape(str(fm.get('task')))} | Branch: `{fm.get('branch')}`\n"
        f"[bold cyan]👤 Author:[/bold cyan] {fm.get('author')} | Date: {fm.get('date')}",
        title="⚡ Resuming from Handoff ⚡", border_style="yellow"
    ))
    
    console.print(f"[bold cyan]Activation Prompt:[/bold cyan]")
    console.print(Panel(Text(activation_prompt), border_style="cyan"))
    
    agent_cli = args.agent or "claude"
    mode = "inline" if args.interactive else "popup"
    
    console.print(f"[bold green]Waking up next agent ({agent_cli}) in {mode} mode...[/bold green]")
    
    # Escape prompt for CLI
    escaped_prompt = activation_prompt.replace('"', '\\"')
    
    if mode == "popup":
        # On Windows, Start-Process or start cmd.exe
        # We start a new console window running the agent
        cmd = f'start cmd.exe /k "{agent_cli} \\"{escaped_prompt}\\""'
        subprocess.Popen(cmd, shell=True)
        console.print(f"[green]Successfully spawned a new interactive {agent_cli} session![/green]")
    else:
        # Inline execution, blocks current script
        try:
            subprocess.run([agent_cli, activation_prompt])
        except FileNotFoundError:
            console.print(f"[red]Error: CLI tool '{agent_cli}' not found in PATH.[/red]")

def cmd_log(args):
    """View log of progress commits."""
    if not COMMITS_DIR.exists():
        console.print("[yellow]No commits found (commits directory doesn't exist).[/yellow]")
        return
        
    commits = []
    for filename in os.listdir(COMMITS_DIR):
        if filename.startswith('commit_') and filename.endswith('.md'):
            commit_path = COMMITS_DIR / filename
            fm, _ = read_markdown_file(commit_path)
            if fm:
                commits.append(fm)
                
    if not commits:
        console.print("[yellow]No commits logged yet.[/yellow]")
        return
        
    # Sort commits by date descending
    commits.sort(key=lambda x: x.get('date', ''), reverse=True)
    
    table = Table(title="Gitask Commits History")
    table.add_column("Date", style="cyan")
    table.add_column("Task", style="magenta")
    table.add_column("Author", style="yellow")
    table.add_column("Message", style="white")
    table.add_column("Status", style="green")
    
    for c in commits:
        table.add_row(c.get('date', ''), c.get('task', ''), c.get('author', ''), c.get('message', ''), c.get('status', ''))
    console.print(table)

def main():
    parser = argparse.ArgumentParser(description="Gitask: Autonomous Git-like Task System for Obsidian Vaults")
    subparsers = parser.add_subparsers(dest="command", help="Gitask Commands")
    
    # init
    subparsers.add_parser("init", help="Initialize Gitask in the vault")
    
    # branch
    parser_branch = subparsers.add_parser("branch", help="Create or switch branches")
    parser_branch.add_argument("name", nargs="?", help="Branch name")
    
    # create
    parser_create = subparsers.add_parser("create", help="Create a new task")
    parser_create.add_argument("title", help="Task title")
    parser_create.add_argument("--priority", choices=["low", "medium", "high"], default="medium", help="Task priority")
    parser_create.add_argument("--assignee", help="Task assignee")
    parser_create.add_argument("--evidence", help="Comma-separated evidence wikilinks")
    
    # checkout
    parser_checkout = subparsers.add_parser("checkout", help="Checkout active task")
    parser_checkout.add_argument("task_id", help="Task ID (e.g. T-001)")
    
    # status
    subparsers.add_parser("status", help="Show active task status")
    
    # commit
    parser_commit = subparsers.add_parser("commit", help="Commit task progress")
    parser_commit.add_argument("-m", "--message", required=True, help="Progress message")
    parser_commit.add_argument("--status", choices=["todo", "in_progress", "blocked", "done"], help="Update task status")
    parser_commit.add_argument("--lesson", help="Lesson learned during this turn")
    
    # handoff
    parser_handoff = subparsers.add_parser("handoff", help="Prepare handoff and lesson for the next agent")
    parser_handoff.add_argument("--lesson", required=True, help="Lesson learned during this run")
    parser_handoff.add_argument("--next", help="Next steps to execute (overrides checklist)")
    
    # wake
    parser_wake = subparsers.add_parser("wake", help="Wake up the next agent run")
    parser_wake.add_argument(
        "--agent",
        choices=["grok", "claude", "kimi", "codex"],
        default="grok",
        help="Agent CLI to run (default: grok — multi-harness; Claude is not the only option)",
    )
    parser_wake.add_argument("--interactive", action="store_true", help="Run inline inside the same terminal instead of popup window")
    
    # log
    subparsers.add_parser("log", help="Show progress commit history")
    
    args = parser.parse_args()
    
    if not args.command:
        parser.print_help()
        sys.exit(0)
        
    # Auto-initialize if running commands other than init
    if args.command != "init" and not STATE_FILE.exists():
        console.print("[yellow]Gitask state file not found. Running auto-initialization...[/yellow]")
        cmd_init(None)
        
    commands_map = {
        "init": cmd_init,
        "branch": cmd_branch,
        "create": cmd_create,
        "checkout": cmd_checkout,
        "status": cmd_status,
        "commit": cmd_commit,
        "handoff": cmd_handoff,
        "wake": cmd_wake,
        "log": cmd_log
    }
    
    commands_map[args.command](args)

if __name__ == "__main__":
    main()
