---
type: meta
title: "Dashboard"
created: 2026-07-05
updated: 2026-07-06
lint_run: 14
lint_errors: 53
lint_warnings: 8
lint_open_actions: 16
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

## Lint Status (Run 14 — 2026-07-06)

| Metric | Value |
|---|---|
| Last run | 2026-07-06 (Run 14, automated) |
| Pages scanned | 52 (51 unique stems) |
| Errors | 53 (1 dup filename + 51 dead links + 3 stale claims) |
| Warnings | 8 orphan pages (↓1 from Run 13 confirmed) |
| Open actions | 16 |
| Resolved since last run | 0 |

> ⚠️ **Ongoing:** Launch date 2026-07-06 is now past — stale "today" claims in `entities/Good AI.md`, `concepts/Launch Phases July 2026.md`, and `hot.md` need Kev update.

See [[lint-report-2026-07-06]] for full action list.

## Orphan Pages (no inbound links)
```dataview
LIST FROM "wiki" WHERE length(file.inlinks) = 0 AND file.name != "index" AND file.name != "log" AND file.name != "hot" SORT file.mtime DESC
```

## Lint History
```dataview
TABLE run, status, updated FROM "wiki/meta" WHERE contains(title, "Lint Report") SORT updated DESC
```
