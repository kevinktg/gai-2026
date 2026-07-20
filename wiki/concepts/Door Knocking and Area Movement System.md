---
type: concept
title: "Door Knocking and Area Movement System"
created: 2026-07-16
updated: 2026-07-16
tags: [concept, kismet, field-ops, delivery]
status: seed
---

# Door Knocking and Area Movement System

Kismet's Phase 3 field-ops build: a phone-first, no-custom-app system for planning and tracking door-knocking campaigns. Data hierarchy Campaign -> Suburb -> Street/Run (status Planned/Active/Completed); reps share location via native Google Maps; capture via Forms (max 5 questions + auto address/contact/rep ID/interest); output is a Suburb-Level Reporting dashboard.

## Why it matters
The concrete use case the entire Kismet stack ([[n8n]]/[[Notion]]/[[JustCall]]) exists to serve. Reusable pattern for field-sales automation.

## Sources
- [[Door Knocking Script]] — the field script asset for this system (stub; original PDF not in `.raw/`, engagement dead per [[Kismet Channel Removal Decision]])

## Related
- [[Kismet Phase 3 Stack Integration]]
- [[ASAP Money Playbook Jun2026]] / [[Cash-Bridge Playbook]] — the asymmetry: door-knocking is a *delivered capability* here but a *rejected GTM* for Good AI itself
