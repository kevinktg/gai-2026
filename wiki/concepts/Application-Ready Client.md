---
type: concept
title: "Application-Ready Client"
created: 2026-07-07
updated: 2026-07-07
tags: [concept, unit-of-value, kismet, referral, output, qualification]
status: active
---

# Application-Ready Client

> An *application-ready client* is a lead or prospect that has been structured, documented, and digitally prepared to the point where a referral partner (lender, insurer, accountant, advisor) can immediately act on them — without the partner needing to perform their own discovery, gather documents, or qualify from scratch.

## What makes a client "application-ready"?

Within the Kismet engagement (the originating context), a client became application-ready when they had:

- Financial position documented and structured (income, liabilities, assets)
- AI-generated summary of their situation in a format accepted by the referral target
- Digital systems in place to receive and track the referral outcome
- Compliance flags checked (APRA/AUSTRAC/PRIS-relevant disclosures addressed)

The specific checklist is not fully defined in available sources — `[NEEDS KEV]` — confirm with Kismet artefacts what the exact acceptance criteria were.

## Role in the Good AI value chain

Application-Ready Client is the *unit of output* in the [[B2B Referral Hub]] model:

```
Good AI (operator)
  → deploys [[Diagnostic Discovery]] on raw lead
  → produces Application-Ready Client
  → delivers to [[Kismet]] (or other hub partner)
  → partner places client into their referral network
```

## Portability

The concept is not Kismet-specific. Any referral network business facing a lead-quality bottleneck is a potential buyer of this output:
- Mortgage brokers (clients need deposit documentation + servicing proof)
- Financial planners (clients need goal-structured financials + risk profile)
- Accountants (clients need accounts-ready bookkeeping + entity structure)
- Insurance brokers (clients need risk-documented assets + claims history)

## Failure modes

- If "application-ready" is defined loosely, partners can always claim clients aren't ready (quality dispute risk)
- The concept requires a documented acceptance criteria SLA with each hub partner before engagement

## Related

- [[B2B Referral Hub]] — the model this concept operates within
- [[Diagnostic Discovery]] — the process used to produce application-ready clients
- [[Kismet]] — originating partner (dead channel; see [[Kismet AI Strategy Lineage]])
- [[Discovery Framework]] — methodology cross-reference
- [[Sales SOP]] — Good AI's own lead-to-close motion (different from the hub model)
