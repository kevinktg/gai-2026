---
type: meta
title: "Dashboard"
created: 2026-07-05
updated: 2026-07-21
lint_run: 16
lint_errors: 0
lint_warnings: 15
lint_open_actions: 3
status: active
tags: [meta, dashboard]
---

# Wiki Dashboard

## Recent Activity
```dataview
TABLE type, status, updated FROM "wiki" SORT updated DESC LIMIT 15
```

## Tasks (gitask)
```dataview
TABLE status, priority, assignee FROM "wiki/tasks" WHERE type = "task" SORT priority ASC
```

## Seed Pages (Need Development)
```dataview
LIST FROM "wiki" WHERE status = "seed" SORT updated ASC
```

## Entities Missing Sources
```dataview
LIST FROM "wiki/entities" WHERE !sources OR length(sources) = 0
```

## Open Questions
```dataview
LIST FROM "wiki/questions" WHERE answer_quality = "draft" SORT created DESC
```

## Sources (by ingested date)
```dataview
TABLE updated FROM "wiki/sources" WHERE type = "source" SORT updated DESC
```

## Concepts Coverage
```dataview
TABLE status, updated FROM "wiki/concepts" WHERE type = "concept" SORT updated DESC
```

## Source crosslink health (the gate, measured live)

Sources below the ≥8 threshold. **Read the classification in [[lint-report-2026-07-20]] before treating any of these as work** — 29 of them are under-*sourced*, not under-linked (dead-engagement archive, unread `.docx`, undelivered PDF), and cannot be fixed by adding links.

```dataview
TABLE length(file.inlinks) AS inbound, status
FROM "wiki/sources"
WHERE length(file.inlinks) < 8
SORT length(file.inlinks) ASC
```

## Sources not yet re-ingested from `03\.raw\`

> [!stale] Corrected 2026-07-20 — the previous text here was FALSE
> This panel used to read *"42 of 50 source pages have no file in `.raw\sources\` … pages whose sources were never delivered, not failed ingests."* **Wrong.** It came from scanning `wiki\.raw\` (which Kev deliberately emptied so the root would be the sole inbox) instead of **`03\.raw\`, which holds 279 files — the full corpus**. These pages are **under-ingested, not under-sourced**; 14 have since been completed from material that was on disk the whole time.

Canonical inbox: **`03\.raw\`**. Canonical manifest: **`03\.raw\.manifest.json`** (keys `03/<file>.md`). Pages below still point at a legacy `source_file` and have not been re-ingested from it:

```dataview
TABLE source_file, status FROM "wiki/sources" WHERE !contains(source_file, ".raw/") SORT file.name ASC
```

## Lint Status (2026-07-21)

| Metric | Value |
|---|---|
| Last run | **2026-07-21** (filesystem transport) |
| Markdown pages on disk | **212** |
| Checks complete | 1-8 + naming + writing-style · 9 & 10 skipped by detection (no address counter, no tiling script) |
| Dead links (content) | **0** (51 naive hits = example links in old reports) |
| Stale claims | **0 open** — Voice Op Layer SLA resolved |
| Empty sections | **0** — first scan's 21 were false positives (container H2s + templates) |
| Orphans | **0 actionable** — 3 content orphans fixed this run; 11 remaining are gitask/infra by-design |
| Real issues | 8 dupe filenames (open) + 7 naming (report-only) + 2 infra frontmatter |
| Fixed this run | 3 orphan links, purpose.md frontmatter, hot.md stale line, dashboard refresh |
| Open actions | **1** — 8 dupe filename merges (canonical-folder call, needs Kev) |

See [[lint-report-2026-07-21]] for the full action list.

> ⚠️ **Instrument warning:** figures in [[lint-report-2026-07-19]] came from `obsidian backlinks` measuring vault `02\08-Model-Handbook-2026`, not 03. They are invalid. Measure on the filesystem until 03 is Obsidian's active vault.

> ⚠️ **Ongoing:** launch date 2026-07-06 is past — stale "today" claims in `entities/Good AI.md` and `concepts/Launch Phases July 2026.md` still need Kev update.

See [[lint-report-2026-07-20]] for the full action list; [[lint-report-2026-07-06]] for history.

## Orphan Pages (no inbound links)
```dataview
LIST FROM "wiki" WHERE length(file.inlinks) = 0 AND file.name != "index" AND file.name != "log" AND file.name != "hot" SORT file.mtime DESC
```

## Lint History
```dataview
TABLE run, status, updated FROM "wiki/meta" WHERE contains(title, "Lint Report") SORT updated DESC
```

