---
type: entity
title: "JustCall"
created: 2026-07-16
updated: 2026-07-16
tags: [entity, product, telephony, kismet, stack]
status: active
---

# JustCall

Telephony + AI vendor (v2) in the [[Kismet Phase 3 Stack Integration]] stack. Provides AI Number Health & Smart Recommendations (Jan 2026). Emits `call.summary.completed` webhooks into [[n8n]]; webhooks are non-sequential -> dedupe via a cryptographic ID property.

## Related
- [[Kismet Phase 3 Stack Integration]] · [[n8n]]
