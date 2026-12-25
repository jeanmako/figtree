# Figtree decision register

Decisions are the rules that form Figtree's cornerstone and its reasons for restraint. Breaking one would break a
product promise or let Figtree become something it refuses to be, not just require a refactor.

A decision is **not** a design choice. Field lists, naming, constraints, how a module works and what a record
contains are recorded in the schema, the tests, the module READMEs and the PR descriptions. Most sub-milestones have
no decision of their own. When in doubt, it is not a decision.

Each decision is a sentence or two. The product-level decisions are in [`product-spec.md`](product-spec.md); scope
and sequence are in [`roadmap.md`](roadmap.md).

## Rules

- IDs are never renumbered or reused, so references stay valid. Format: `M<sub-milestone>-D<nn>` for product and
  domain decisions, `-T-<nn>` for technical ones, `-I-<nn>` for invariants, `X-D<nn>` for cross-cutting, and
  `OPEN-<nn>` for open items. The hyphen in T and I IDs is a historical quirk from M1.1; keep it.
- Status: Proposed, Accepted, Deferred, Superseded.
- A change to an Accepted decision needs explicit agreement. It is made with a new ID that says what it supersedes,
  and the old row becomes "Superseded by <new ID>". Small wording fixes may amend a row in place.
- Rationale is one line. Longer reasoning belongs in the PR or the conversation.
- Code PRs list the IDs they implement or reverse. The implementation log at the bottom links them.
- Decisions are grouped by sub-milestone. A sub-milestone with no decision of its own has no section.

## Cross-cutting

| ID    | Decision                                                                                                                | Status   |
| ----- | ----------------------------------------------------------------------------------------------------------------------- | -------- |
| X-D01 | Workspace is the business-data ownership boundary.                                                                      | Accepted |
| X-D02 | Commitment is the central domain concept.                                                                               | Accepted |
| X-D03 | Original baseline is preserved; changes are recorded separately.                                                        | Accepted |
| X-D04 | Catalog data must not rewrite established commitment records.                                                           | Accepted |
| X-D05 | Requests, proposals, approvals and incorporated changes are distinct concepts.                                          | Proposed |
| X-D06 | Client silence never constitutes approval.                                                                              | Accepted |
| X-D07 | Deterministic application logic controls authoritative state and calculations.                                          | Accepted |
| X-D08 | AI assists with extraction, gap detection, scope comparison and drafting, but does not independently authorize changes. | Accepted |
| X-D09 | Domain history must remain traceable.                                                                                   | Proposed |
| X-D10 | Figtree must not expand into general project management, CRM, invoicing or accounting.                                  | Accepted |
| X-D11 | Historical records must remain understandable even if reusable business information changes.                            | Proposed |
| X-D12 | A record's current state must be distinguishable from the events and decisions that produced it.                        | Proposed |
| X-D13 | Commitment-bearing data is retired by archiving, never deleted.                                                         | Accepted |

## M1.1 Workspace as business boundary

| ID       | Decision                                                                                                                                            | Status   |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| M1.1-D03 | A workspace-owned record is never read or changed by ID alone, and a record in another workspace is indistinguishable from one that does not exist. | Accepted |

## M1.2 Client management

| ID       | Decision                                                                               | Status   |
| -------- | -------------------------------------------------------------------------------------- | -------- |
| M1.2-D04 | Client records do not own scope, deliverables, commercial terms or commitment history. | Accepted |

## M1.3 People and contacts

| ID       | Decision                                                                             | Status   |
| -------- | ------------------------------------------------------------------------------------ | -------- |
| M1.3-D04 | Authorization must be explicit and must not be inferred merely from being a contact. | Accepted |     |
