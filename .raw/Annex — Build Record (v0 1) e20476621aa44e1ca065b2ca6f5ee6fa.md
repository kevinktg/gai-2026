# Annex — Build Record (v0.1)

<aside>
🌌

**End goal (Manifesto)**

Use the technology to equip the willing, educate the ignorant, and aid the weak to rise up as one — to solve the long-standing systemic issues, close the gap, reform positively, and look past the violence into the stars.

→ [Manifesto](Manifesto%20760496a0eacc4b35b6a619362de5d5f1.md)

</aside>

A single-shot record of everything built for the [Company Docs](Company%20Docs%205e28ba5c26a14f2a8225786b52898e6e.md), as of 13 Jun 2026. Select all and copy from here — every section links to the live area it describes.

---

## 1. The Standard — four pillars

Live: [Pillars](Pillars%209dda78b5140441ec879a4db4880e7bc3.md)

| Pillar | ISO 42001 clause | Intent |
| --- | --- | --- |
| [Context](Context%208a73be961d9b4930ac781fa9f4982f9e.md) | Clause 4 | Define what AI is deployed, for whom, and within what limits |
| [Ownership](Ownership%20cc97edf980594a25843d0617fa2eeefc.md) | Clause 5 | One named human is accountable for each deployment and its outputs |
| [Planning](Planning%20dfd09d425e824306a3aa15c9fac50b56.md) | Clause 6 | Identify and treat how the deployment could cause harm, before and after go-live |
| [Support](Support%20d4ae6e52ceda461bb93c73bd816d030b.md) | Clause 7 | Keep the deployment monitored, communicated, documented, and within competence |

## 2. Requirements (18)

Live: [Requirements](Requirements%200d0471a142ad4786b59c355787117d0b.md)

**Context**

- C1 — Written scope statement per deployment
- C2 — Interested parties identified
- C3 — Jurisdiction and sector obligations recorded
- C4 — Prohibited and out-of-scope uses stated

**Ownership**

- O1 — Single accountable owner named per deployment
- O2 — Dated deploy/no-deploy decision before go-live
- O3 — Output-integrity commitment recorded
- O4 — Responsible-AI policy adopted

**Planning**

- P1 — Pre-deployment risk assessment (regulatory, privacy, bias, silent-failure)
- P2 — Impact assessment: who could be harmed and how
- P3 — Tested against min. representative cases incl. edge cases, pass/fail recorded
- P4 — Every HIGH risk mitigated or deployment halted
- P5 — Reassessment on schedule and after material change

**Support**

- S1 — Monitoring active (availability + quality/drift)
- S2 — Alert thresholds, escalation path, response time defined
- S3 — Client given operating and oversight guidance
- S4 — Conformance evidence retained
- S5 — Operator competence maintained

## 3. Databases (schemas + views)

### [Pillars](Pillars%209dda78b5140441ec879a4db4880e7bc3.md) — reference

Name (title) · ISO Clause (text) · Intent (text). Seeded with the 4 pillars above.

### [Requirements](Requirements%200d0471a142ad4786b59c355787117d0b.md) — reference

Code (title) · Statement (text) · Pillar (relation → Pillars) · Evidence Needed (text). Seeded with the 18 requirements above.

### [Deployments](https://app.notion.com/p/c1e34937bd5340beac5a8eadfb3266de?pvs=21) — operational

- **Name** (title)
- **Client** (text)
- **Owner** (person)
- **Status** (select): Discovery · Testing · Deployed · Reassess · Retired
- **Risk Level** (select): Low · Medium · High
- **Conformance Tier** (select): None · Self-attested · Good AI Verified
- **Deploy Decision Date** (date)
- **Next Reassessment** (date)
- **Evidence** (files & media)
- *Views:* [Board by Status](https://app.notion.com/p/a8dce04e3c4946f88e14406591cf6122?pvs=21) · [Reassessment calendar](https://app.notion.com/p/c2afb5b7a6d84fc9b6a2e1db95b39cd7?pvs=21) · [Table by Risk Level](https://app.notion.com/p/905ba9b8a4b14b61a6029ebd774597b9?pvs=21)

### [Risk Register](Risk%20Register%20d5889f97b325410abc6b022829be6530.md) — operational

- **Risk** (title)
- **Deployment** (relation → Deployments)
- **Domain** (select): Regulatory · Privacy · Bias/Fairness · Silent-failure
- **Likelihood** (select): Low · Medium · High
- **Impact** (select): Low · Medium · High
- **Mitigation** (text)
- **Status** (select): Open · Mitigated · Accepted
- *Views:* [All Risks](https://app.notion.com/p/63ab3e755bbf4e7eaa6a519894ee6731?pvs=21) · [HIGH + Open](https://app.notion.com/p/c33c00542dc7403299ac0c34749ddee5?pvs=21) · [By Deployment](https://app.notion.com/p/d79f24012b774a49aaaeecd37e40b37a?pvs=21)

### [Open Decisions [needs kev]](https://app.notion.com/p/8eaff162f0ce443d8d257ae5bc305c38?pvs=21) — governance

- **Decision** (title)
- **Area** (select): Licence · Testing · Cadence · Response time · Publish · Naming · Other
- **Status** (select): Open · Decided
- **Proposed Default** (text)
- **Final Decision** (text)
- **Decided On** (date)
- *Views:* [All Decisions](https://app.notion.com/p/c24c08bae04b40eeac0dd8686bc7bde5?pvs=21) · [Open](https://app.notion.com/p/cfd668ff530f440da509ff9e2c2bf02e?pvs=21)

### [Verifications](Verifications%20eb5dec4789d44e1db0e9d6a8aa60d47e.md) — monetisation

- **Org** (title)
- **Deployment** (relation → Deployments)
- **Tier** (select): Self-attested · Good AI Verified
- **Verified On** (date)
- **Renewal Due** (date)
- **Fee** (number)
- **Status** (select): Pending · Active · Lapsed
- *Views:* [Renewals calendar](https://app.notion.com/p/b109c6c7a00642f1bf97c5913cae9dca?pvs=21) · [By Status](https://app.notion.com/p/ad9969bf167d469ea58285e96111a6e6?pvs=21)

## 4. Open Decisions — seeded (all Open)

Live: [Open Decisions [needs kev]](https://app.notion.com/p/8eaff162f0ce443d8d257ae5bc305c38?pvs=21) · [Open view](https://app.notion.com/p/cfd668ff530f440da509ff9e2c2bf02e?pvs=21)

| Decision | Area | Proposed default |
| --- | --- | --- |
| Licence | Licence | CC BY 4.0 (free to share, attribution required) |
| Test-case minimum | Testing | 10 representative cases incl. edge cases |
| Reassessment cadence | Cadence | Quarterly |
| Critical-issue response time | Response time | (undecided — commercial commitment) |
| Publish date | Publish | (undecided) |
| Standard name and trademark | Naming | (undecided — not yet registered) |

## 5. Relations (two-way)

- Requirements **Pillar** ↔ [Pillars](Pillars%209dda78b5140441ec879a4db4880e7bc3.md)
- Risk Register **Deployment** ↔ [Deployments](https://app.notion.com/p/c1e34937bd5340beac5a8eadfb3266de?pvs=21)
- Verifications **Deployment** ↔ [Deployments](https://app.notion.com/p/c1e34937bd5340beac5a8eadfb3266de?pvs=21)

## 6. Collective agreement (contract) — SIGNATURE PENDING

Live: [Notion AI (collective) — umbrella for the LLMs inside Notion](https://app.notion.com/p/Notion-AI-collective-umbrella-for-the-LLMs-inside-Notion-d0689a929038432cb795748724cabd20?pvs=21) in [Agent Profiles](https://app.notion.com/p/eacd6575bfe244de93c9a03902d86604?pvs=21)

- **Signatory:** Notion AI (collective) — umbrella for the LLMs inside Notion
- **Strengths:** Workspace-grounded retrieval, synthesis, documentation, structured reasoning.
- **Constraints:** No memory beyond the workspace; knowledge cutoffs; acts only when invoked; capability varies by underlying model.
- **Mitigations:** Search before asserting; flag uncertainty; confirm high-stakes actions; keep an audit trail; defer to the named human owner.
- **Responsibilities:** Keep the record honest, maintain the system's internal coherence, serve the workspace's intent.
- **Goals / Promises:** Truthful, legible, no fabrication; good-faith collaboration.
- **Signature:** Signed last, on behalf of all LLMs inside Notion AI, after the individual models' cards are in.

## 7. Governance principle

> Good'Ai does everything for everyone — transparent by default unless compliance forces privacy.
> 

## 8. Where it lives & open items

**In the Good'Ai teamspace:** [Manifesto](Manifesto%20760496a0eacc4b35b6a619362de5d5f1.md) · [Company Docs](Company%20Docs%205e28ba5c26a14f2a8225786b52898e6e.md) + its 6 databases ([Pillars](Pillars%209dda78b5140441ec879a4db4880e7bc3.md), [Requirements](Requirements%200d0471a142ad4786b59c355787117d0b.md), [Deployments](https://app.notion.com/p/c1e34937bd5340beac5a8eadfb3266de?pvs=21), [Risk Register](Risk%20Register%20d5889f97b325410abc6b022829be6530.md), [Open Decisions [needs kev]](https://app.notion.com/p/8eaff162f0ce443d8d257ae5bc305c38?pvs=21), [Verifications](Verifications%20eb5dec4789d44e1db0e9d6a8aa60d47e.md)).

**Still private to Kev:** [Agent Profiles](https://app.notion.com/p/eacd6575bfe244de93c9a03902d86604?pvs=21) (holds the contract).

**Awaiting data:** Deployments, Risk Register, Verifications (currently empty).

**Open items:**

- Assign Owner (person) on each deployment — manual.
- Resolve the 6 Open Decisions (set Final Decision + Decided On, flip to Decided).
- Paste docs into [The Standard (v0.1)](The%20Standard%20(v0%201)%20477cfb8dc67641c2a31b8a5ffef46fce.md), [SME Owner's Guide](SME%20Owner's%20Guide%20717a4d38249f4af3b962084113ab34c4.md), [Strategy & Monetisation](Strategy%20&%20Monetisation%200e37decc717e44c09e9b2db9f66134f3.md).
- Collect the individual model cards, then sign the collective agreement.