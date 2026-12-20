# Figtree decision register

The single source for decision status. The roadmap ([`roadmap.md`](roadmap.md)) owns scope and sequence, and the
product specification ([`product-spec.md`](product-spec.md)) owns product intent. The app code cites decision IDs
only.

## Rules

- IDs are never renumbered or reused, so references stay valid. Format: `M<sub-milestone>-D<nn>` for product and
  domain decisions, `-T-<nn>` for technical ones, `-I-<nn>` for invariants, `X-D<nn>` for cross-cutting, and
  `OPEN-<nn>` for open items. The hyphen in T and I IDs is a historical quirk from M1.1; keep it.
- Status: Proposed, Accepted, Deferred, Superseded.
- A change to an Accepted decision needs explicit agreement. It is made with a new ID that says what it supersedes,
  and the old row becomes "Superseded by <new ID>". Small wording fixes may amend a row in place.
- Rationale is one line. Longer reasoning belongs in the PR or the conversation.
- Dates come from git history, not from this file.
- Code PRs list the IDs they implement or reverse. The implementation log at the bottom links them.
- Decisions for Milestones 2 to 7 still live in the roadmap. Each sub-milestone's decisions move here when it is
  reviewed.

## Cross-cutting

| ID    | Decision                                                                                                                                                                                                         | Status   |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| X-D01 | Workspace is the business-data ownership boundary.                                                                                                                                                               | Accepted |
| X-D02 | Commitment is the central domain concept.                                                                                                                                                                        | Accepted |
| X-D03 | Original baseline is preserved; changes are recorded separately.                                                                                                                                                 | Accepted |
| X-D04 | Catalog data must not rewrite established commitment records.                                                                                                                                                    | Accepted |
| X-D05 | Requests, proposals, approvals and incorporated changes are distinct concepts.                                                                                                                                   | Proposed |
| X-D06 | Client silence never constitutes approval.                                                                                                                                                                       | Accepted |
| X-D07 | Deterministic application logic controls authoritative state and calculations.                                                                                                                                   | Accepted |
| X-D08 | AI assists with extraction, gap detection, scope comparison and drafting, but does not independently authorize changes.                                                                                          | Accepted |
| X-D09 | Domain history must remain traceable.                                                                                                                                                                            | Proposed |
| X-D10 | Figtree must not expand into general project management, CRM, invoicing or accounting.                                                                                                                           | Accepted |
| X-D11 | Historical records must remain understandable even if reusable business information changes.                                                                                                                     | Proposed |
| X-D12 | A record's current state must be distinguishable from the events and decisions that produced it.                                                                                                                 | Proposed |
| X-D13 | Commitment-bearing data uses `restrict` on workspace FKs; archive is the normal way to retire a record.                                                                                                          | Accepted |
| X-D14 | Database constraints enforce structural invariants (relationships, uniqueness, type pinning, and the data shape a unique index depends on). Input hygiene (trimming, blank values, formats) lives in validators. | Proposed |

## M1.1 Workspace as business boundary

| ID        | Decision                                                                                                                                | Status   |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| M1.1-D01  | Workspace is the ownership boundary for business-domain records (with X-D01).                                                           | Accepted |
| M1.1-D02  | Every workspace-owned table has a non-null `workspace_id`; `created_by` is audit only.                                                  | Accepted |
| M1.1-D03  | Services and repos take the workspace from the actor; no workspace-owned record is loaded by ID alone; a foreign record is `not_found`. | Accepted |
| M1.1-D04  | Workspace = tenant; business entity = provider legal identity; client = counterparty. One legal entity per workspace in v1.             | Accepted |
| M1.1-T-01 | Child tables carry `workspace_id` with composite FKs.                                                                                   | Accepted |
| M1.1-T-02 | Postgres row-level security.                                                                                                            | Deferred |
| M1.1-T-03 | Milestone 1 enforces membership only; role permissions come via service-level checks.                                                   | Accepted |
| M1.1-I-01 | Archived workspaces reject mutations by default; only the lifecycle procedure is exempt.                                                | Accepted |

## M1.2 Client management

| ID       | Decision                                                                                                                                                                                                                    | Status                           |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| M1.2-D01 | Client is a workspace-owned resource.                                                                                                                                                                                       | Accepted                         |
| M1.2-D02 | Client identity is separate from commitment identity.                                                                                                                                                                       | Accepted                         |
| M1.2-D03 | A client can participate in multiple commitments within the same workspace.                                                                                                                                                 | Accepted                         |
| M1.2-D04 | Client records do not own scope, deliverables, commercial terms or commitment history.                                                                                                                                      | Accepted                         |
| M1.2-D05 | Client types and required identity fields follow the specification. Resolved: the specification defines no types; the individual/company split is a Figtree decision (D17).                                                 | Accepted                         |
| M1.2-D06 | Base plus subtype tables, first version.                                                                                                                                                                                    | Superseded by M1.2-D14, then D17 |
| M1.2-D07 | A client's type is immutable. Incorporating means a new company client, with the individual client archived. Structural, through the subtype composite FKs.                                                                 | Accepted                         |
| M1.2-D08 | An individual client links to one person through `client_individuals.person_id` and has no contact record. Email and phone live on the person.                                                                              | Accepted                         |
| M1.2-D09 | One company is one contracting legal entity. Its address and tax identity live on it; multi-entity groups are separate clients, with grouping deferred to a nullable parent link.                                           | Accepted                         |
| M1.2-D10 | Fields. On `clients`: type, name, note, client_since, address, created_by, archived_at. Individuals add person_id. Companies add legal_name and main_contact_id. Further fields are additive.                               | Accepted                         |
| M1.2-D11 | Clients are archived, never deleted. Hard delete is allowed only while nothing references the client, enforced from Milestone 2.                                                                                            | Accepted                         |
| M1.2-D12 | Outside records reference `client.id` and `contact.id` only. Person identity sits beneath them.                                                                                                                             | Accepted                         |
| M1.2-D13 | Extension guardrail: the contract is the shape of the Client API resource, not the storage layout. Integration references and custom data live in extension-owned tables, never as columns on client tables.                | Accepted                         |
| M1.2-D14 | Single-table client.                                                                                                                                                                                                        | Superseded by M1.2-D17           |
| M1.2-D17 | A client is a base record plus one subtype record per type: `client_individuals` (person link) and `client_companies` (legal name, main contact). The base is the only table other resources reference.                     | Accepted                         |
| M1.2-D18 | Naming: `people`, `clients`, `client_individuals`, `client_companies`, `client_contacts`. Client type values are `individual` and `company`. "Organization" is avoided because it collides with Better Auth's organization. | Accepted                         |

## M1.3 People and contacts

| ID       | Decision                                                                                                                                                                                                                                                                                                                             | Status                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| M1.3-D01 | A contact is the membership of a person in one company client, carrying title. A person may be a contact at several companies and may also be an individual client.                                                                                                                                                                  | Accepted               |
| M1.3-D02 | A client may have multiple contacts.                                                                                                                                                                                                                                                                                                 | Accepted               |
| M1.3-D03 | Commitment participation is represented in the context of the commitment, not inferred solely from client contact membership.                                                                                                                                                                                                        | Accepted               |
| M1.3-D04 | Authorization must be explicit and must not be inferred merely from being a contact.                                                                                                                                                                                                                                                 | Accepted               |
| M1.3-D05 | Detailed approval and authorization workflows are implemented with change management, not in this milestone.                                                                                                                                                                                                                         | Proposed               |
| M1.3-D06 | Commitment participants move to 2.1, because they need commitments to reference. 1.3 builds people and contacts only.                                                                                                                                                                                                                | Accepted               |
| M1.3-D07 | Participant shape, built in 2.1: (commitment, client, optional contact, role). The contact is null for an individual client; composite FKs tie the contact to the commitment's client. The role set stays open until Milestones 2 to 5.                                                                                              | Accepted               |
| M1.3-D08 | A person's email is optional at creation and becomes required when a link is sent (Milestone 2 rule).                                                                                                                                                                                                                                | Accepted               |
| M1.3-D09 | One person per normalized email per workspace; one active membership per person per client.                                                                                                                                                                                                                                          | Accepted               |
| M1.3-D10 | Primary flag on contacts.                                                                                                                                                                                                                                                                                                            | Superseded by M1.3-D17 |
| M1.3-D11 | The company-to-contacts FK cascades; participants and approvals reference contacts with `restrict`; the main-contact FK is `no action`.                                                                                                                                                                                              | Accepted               |
| M1.3-D12 | No role-definition or role-assignment tables. A participant's role is one value from a closed set in code; storage form is decided in 2.1.                                                                                                                                                                                           | Proposed               |
| M1.3-D13 | A participant has one descriptive role per commitment. Authority is separate, attaches to the participant ID, and is designed in 5.3 and 6.3.                                                                                                                                                                                        | Proposed               |
| M1.3-D14 | People are workspace-scoped and never shared across workspaces. The person is authoritative for name, email and phone; title and role are per relationship. Matching is by normalized email only.                                                                                                                                    | Accepted               |
| M1.3-D15 | An individual client's display name is a denormalized copy of the person's name, updated in the same transaction when the name changes.                                                                                                                                                                                              | Accepted               |
| M1.3-D16 | Creating a contact or individual with an email that already exists in the workspace links the existing person after confirmation.                                                                                                                                                                                                    | Accepted               |
| M1.3-D17 | A company may designate one of its active contacts as its main contact via `client_companies.main_contact_id` (composite FK to its own contacts). It is the default recipient, never authority. The first contact becomes main; archiving the main contact clears the designation in the same transaction; nothing is auto-promoted. | Accepted               |

## Roadmap amendments

- Milestone 1 exit condition: "Establish who is involved in a potential commitment" removed (applied in `roadmap.md`).
- Milestone 2 already covers participants in the 2.1 approach, M2.1-D03 and its exit condition. 2.1 now points to
  M1.3-D07 for their shape (applied in `roadmap.md`).
- Sub-milestone 1.3 is retitled "People and contacts".

## Open and deferred

| ID      | Item                                                                                                      | Status   | Revisit                                     |
| ------- | --------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------- |
| OPEN-01 | Business-entity model: multi-country types, identifiers, Stripe relationship                              | Deferred | Before commitments snapshot the provider    |
| OPEN-02 | Tokenized-link design: link recipients, step-up verification, deliverability state                        | Deferred | Milestones 2 to 5                           |
| OPEN-03 | Figtree Extensions beyond a platform-ready core (product decision D-42, Proposed)                         | Deferred | When scoped                                 |
| OPEN-04 | Approvals snapshot the actor's identity (name, email, title, company, role)                               | Proposed | Milestones 2 and 5                          |
| OPEN-05 | Archiving a contact revokes their active links in the same transaction                                    | Proposed | When links exist                            |
| OPEN-06 | Company registration and tax numbers                                                                      | Deferred | When a consumer exists; design with OPEN-01 |
| OPEN-07 | An individual client's authority to approve: explicit grant created with the participant row, or implicit | Open     | 5.3                                         |

## Implementation log

| Decisions                              | App repo PR                                                 | Status      |
| -------------------------------------- | ----------------------------------------------------------- | ----------- |
| M1.1 (guard, FK helper, tenancy tests) | [#41](https://github.com/jeanmako/figtree/pull/41)          | complete    |
| M1.2 and M1.3 schema                   | [#50](https://github.com/jeanmako/figtree/pull/50) (schema) | in progress |
