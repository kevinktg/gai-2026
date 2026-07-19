# STATE.md

## Goal
Establish **Good AI** as a highly efficient, productised automation agency delivering online-first solutions globally with a local mission layer in Western Australia.

## Constraints
- **Zero-Behavior-Change:** Built solutions must fit into clients' existing workflows (primarily Google Workspace/Drive/Sheets) without requiring new software adoption.
- **Low Opex/Maintainability:** Restrict custom software hosting costs; prioritize client-owned infrastructure.
- **Enterprise-Default Constraint (§3.4):** Avoid pushing enterprise-scale platforms (e.g., Salesforce, complex databases) when light workspace integrations suffice.
- **Founder Delivery Cap:** Scale acquisition throughput under a strict limit of ~1 hour founder delivery time per deployment.
- **OAuth Security:** Never store credentials/tokens inside n8n directly; use ephemeral per-execution tokens.

## Preferences
- **Branding & Design:** Direct-Mail Brutalist visual language (Warm Cream `#FFF0D0`, Navy `#202C59`, Ink `#111111`, Mustard `#F3A62A`, Coral CTA `#F4442E`; Fraunces + DM Sans + JetBrains Mono; 3px shadows).
- **Core Technology Stack:** Next.js portals overlaying n8n workflows, using `gws-cli` and FastMCP for Workspace integrations.
- **Case Study Strategy:** Leverage the 18-month Perth finance SME backbone engagement as the flagship Direct-to-SME validation case.

---

<state_context>
### Current Ingestion Queue Status
Remaining documents to ingest from the Drive batch export (`drive-download-20260608T080813Z-3-001.zip`):
- SME Automation Diagnostic Question Generation (05-21)
- AI Memory and Context Update (05-14)
- Solo Founder Architecture: Local-First Protocol (06-02)
- AI Architect Workflow Mapping & Automation (05-11)
- AI Solutions Architect Workflow Explained (05-14)
- Deep Research Prompt & Recursive Learning (05-20)
- The 2026 AI Deployment Toolscape (05-17)
- ADHD Executive Function Copilot Research (05-14)
- Palantir, Neurodiversity, and ADHD (05-30)
- OMNICLAUDE-antihandball (doctrine)
- claude-app-finish-work (doctrine)
- AI Strategy Blueprint Validation & Elaboration
- GoodAI Operational Runbook (legacy)
- AI Integration: Uncovering Client Readiness
- Grant Research and Automation Strategy
</state_context>

## Tasks
- [ ] Ingest remaining doc queue items, prioritizing diagnostic questions and local-first protocols.
- [ ] Setup and validate local `gws-cli` pathway (either via global install or virtual environment execution).
- [ ] Define pricing metrics for voice Mid minutes, Custom/Sovereign tiers, and Fractional AI Retainer structure.
- [ ] Confirm contact/demo telephone line for front-facing web portal.
- [ ] Finalize Western Australia (WA) Local Capability Fund (LCF) application template suite.

## In-progress
- [ ] Marketing site polish (goodai.au) incorporating Direct-Mail Brutalist design tokens and launch-gate checklist GAV-001 to GAV-007.

## Blocked
- [ ] GWS CLI Automation (`recipe-share-folder-with-team`) — Reason: Local `gws` command binary is missing/unconfigured in environment PATH.
- [ ] One-Pager Launch confirmation — Reason: Awaiting user confirmation [NEEDS KEV] on open pricing retainers and launch effective date.

## Key Decisions
- **Trillet Backend Integration** — Reason: Selected for voice accents and local data residency (Basic at $149/800min, Pro at $499/2,000min).
- **Kismet Channel Purge** — Reason: Re-based all growth and revenue projections direct-only after channel partner deactivation.
- **Custom Next.js frontends over white-label** — Reason: Strict requirement for secure ephemeral OAuth handling.

## Next Steps
1. Ingest the prioritized SME discovery question files from the Drive queue.
2. Troubleshoot and run the GWS CLI tool via `npx` or local pathing.
3. Align on the remaining pricing values for the Fractional Retainer model.

## Critical
- **Acquisition Throughput:** Direct lead engine must drive target SME customer batches, resolving the Year 1 growth constraint.
- **Credential Security:** Restrict storage of multi-tenant OAuth keys inside centralized automation engines.

## Completed
- [x] Ingest: Voice Agent Architecture Deep Dive (2026-06-06)
- [x] Ingest: SME Automation Strategy Research Plan (2026-05-20)
- [x] Ingest: Good AI Australia Market Strategy Refinement (2026-06-03)

## Verified
- [x] Trust Framework Tiers established: Three-tier structure defined (Self-attested free tier vs paid Good AI Verified mark).

---

## Technical Constraints & Safety Checklist
- [ ] Confirm that no customer OAuth tokens are written to persistent database storage in n8n workflows.
- [ ] Validate that all LLM prompts utilize the unprivileged sandbox pattern before execution.
- [ ] Ensure any references to ISO 42001 alignment maintain the "aligned with" naming rule and never state "certified."
