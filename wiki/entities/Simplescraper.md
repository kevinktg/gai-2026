---
type: entity
title: "Simplescraper"
created: 2026-07-20
updated: 2026-07-20
tags: [entity, product, scraping, data-ingestion, stack]
status: active
---

# Simplescraper

A **Chrome-extension web-scraping tool** that turns unstructured web content into structured JSON/CSV and auto-generated REST APIs. The "data ingestion gateway" layer in [[Layered Stack Architecture]] — the narrowest, most specialised of the four platforms.

## Profile (per source)

- **Scale:** 90,000+ users, 4.6/5 Chrome Store rating. Proprietary, cloud-only (no self-host).
- **Capabilities:** point-and-click selection, AI auto-detection of lists/properties (v2.0), batch + scheduled scraping, direct integration to Google Sheets / Airtable / Zapier / webhooks; every recipe generates a REST endpoint.
- **Pricing:** $39/mo (6,000 credits) to $249/mo (100,000 credits); free 100-credit tier; SERP scraping at Pro ($70/mo).
- **Limits:** not an integration platform, no AI reasoning, minimal enterprise features (no SSO/audit logs). Does one thing — extract web data — well.

## Relevance to Good AI

A cheap, low-maintenance **data-ingress edge** for the [[Lead Engine]] and competitive-intelligence use cases: extract leads/pricing → structured data → [[n8n]] orchestration → downstream. Optional, added only when a build has real web-data needs.

## Related
- [[AI Workflow Platform Analysis]] · [[Layered Stack Architecture]] · [[n8n]] · [[Dify]] · [[Lead Engine]]
