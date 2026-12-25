# Figtree implementation roadmap

> The sequence and scope of the build. The product specification ([`product-spec.md`](product-spec.md)) owns
> product intent. Decision status for Milestone 1 and for the cross-cutting decisions is tracked in
> [`decisions.md`](decisions.md). The decision tables of Milestones 2 to 7 stay here, and move to the register
> when each sub-milestone is reviewed.

## **1. The format we will use**

Every milestone and sub-milestone will have the following structure.

1\. **Purpose statement**

- Goal: What are we trying to achieve?
- Approach: How do we intend to achieve it?
- Reasoning: Why is this the right approach?
- Commitment connection: How does it contribute to Figtree's central purpose?
- Boundary: What are we deliberately not building?

2\. **Scope**

- The specific capabilities and domain responsibilities included.
- The expected outputs.

3\. **Decisions register**

- Explicit decisions, rather than informal recommendations scattered throughout discussions.
- Each decision has an ID, decision, status, reasoning, product/implementation implications, and dependencies.

4\. **Exit condition**

- Observable conditions that must be satisfied before the milestone is considered complete.

5\. **Implementation notes**

- Important invariants and pitfalls to remember while building.

### **Decision governance**

I propose four statuses:

| Status     | Meaning                                                          |
| ---------- | ---------------------------------------------------------------- |
| Accepted   | Settled decision. Implement accordingly.                         |
| Proposed   | My recommendation, awaiting your review and acceptance.          |
| Deferred   | Deliberately postponed; not a blocker for the current milestone. |
| Superseded | Replaced by a later decision that names it.                      |

We will not reopen an accepted decision simply because another implementation approach is interesting. We revisit it only if implementation reveals a concrete contradiction, significant technical constraint, or material product problem.

A decision is a rule that forms a cornerstone of Figtree or a reason for restraint inside it: breaking it would break a product promise, not just require a refactor. Design choices, field lists, naming, constraints and how a module works are not decisions. They live in the schema, the tests, module READMEs and PR descriptions. Most sub-milestones have no decision of their own, and the decision tables below for Milestones 2 to 7 should be filtered the same way when each sub-milestone is reviewed. The implementation register ([`decisions.md`](decisions.md)) supplements the product Decision Register in `product-spec.md`; it does not replace it.

# **2. Figtree implementation roadmap**

The roadmap below is the proposed implementation baseline. The milestone structure is the one we agreed on, with sub-milestones added to make the work manageable.

## **Milestone 1 — Workspace and client foundation**

Foundation

### **Purpose statement**

**Goal:** Establish the business and client context in which commitments will exist.

**Approach:** Build outward from the existing workspace foundation. Introduce minimal client and contact management, with clear ownership and workspace boundaries. Establish the distinction between a client, an individual contact, and a person authorized to participate in a particular commitment.

**Reasoning:** A commitment cannot be understood in isolation. Figtree needs to know which business owns it, who the other party is, and which individuals are involved. However, we should not build a CRM. The required information exists to support commitments, not to manage every aspect of a customer relationship.

**Connection to the commitment:** This milestone establishes the ownership and party relationships required to create a commitment and later record who authorized its changes.

**Boundary:** No sales pipeline, lead management, marketing automation, CRM activity tracking or elaborate contact-management features.

### **Sub-milestones**

#### **1.1 — Workspace as the business boundary**

**Goal:** Establish the workspace as the owner and isolation boundary for all Figtree business data.

**Approach:** Build on the existing workspace model and its relationship with the authenticated account and organization. New business-domain records must belong to a workspace. Workspace context must be established consistently before accessing those records.

**Reasoning:** Shopify's store boundary is a useful architectural reference here. Business resources belong to a specific business context, and that ownership should be explicit rather than inferred from the current user.

**Commitment connection:** Every commitment belongs to the provider's workspace. This relationship must remain unambiguous throughout the commitment lifecycle.

**Decisions register**

Decision: M1.1-D03, in [`decisions.md`](decisions.md).

#### **1.2 — Client management**

**Goal:** Allow a workspace to identify the external party with whom it enters into commitments.

**Approach:** Introduce a workspace-owned Client resource. A client is either an individual or a company; the specification defines no client types, so this split is a design choice made here. Keep the initial information set practical: identity, address, and the person or company details a commitment needs.

**Reasoning:** A client is a reusable relationship. It should not be duplicated every time a new commitment is created. At the same time, a client record should not become a container for the actual terms of a commitment.

**Commitment connection:** Commitments reference clients, but they preserve their own party and commercial context.

**Decisions register**

Decision: M1.2-D04, in [`decisions.md`](decisions.md).

#### **1.3 — People and contacts**

**Goal:** Represent the individuals involved in a client relationship and distinguish their roles from their authority.

**Approach:** Introduce people (one record per human) and contacts (a person's membership in a company client). Commitment participants and their roles are introduced with the commitment in 2.1, because they need a commitment to reference.

**Reasoning:** The person who communicates a request may not be the person authorized to approve a commercial change. A reusable contact record and a commitment-specific role solve different problems.

**Commitment connection:** This information becomes important when requests, proposals, approvals and acknowledgements are recorded.

**Decisions register**

Decision: M1.3-D04, in [`decisions.md`](decisions.md).

**Milestone 1 exit condition**

A workspace can:

- Manage its own client records.
- Associate contacts with clients.
- Maintain workspace data isolation.
- Distinguish a client's identity from the people associated with that client.

## **Milestone 2 — Commitment establishment**

Core domain

### **Purpose statement**

**Goal:** Give Figtree the ability to record what a service provider has actually promised to deliver.

**Approach:** Introduce the Commitment domain and its original baseline. Support manual commitment creation first, including the parties, scope, exclusions, responsibilities, dependencies, timeline and commercial terms. Preserve the established baseline independently of future changes.

**Reasoning:** This is the first milestone that delivers Figtree's central product value. The rest of the system depends on a reliable representation of the original commitment. If this foundation is ambiguous or mutable, execution tracking and change management will eventually become unreliable.

Shopify's order snapshot principle is particularly relevant: a transaction must preserve the information that applied when it was established, regardless of later changes to reusable catalog information.

**Connection to the commitment:** This milestone creates the commitment itself and establishes the authoritative starting point against which all subsequent activity will be evaluated.

**Boundary:** No full proposal builder, e-signature platform, legal contract generator or automated AI contract interpretation.

### **Sub-milestones**

#### **2.1 — Commitment identity and lifecycle**

**Goal:** Establish the Commitment as the central domain resource.

**Approach:** Define its identity, workspace ownership, client relationship, participants, establishment state and lifecycle. Keep the commitment distinct from its baseline and its subsequent changes. A participant is (commitment, client, optional contact, role): the contact is empty for an individual client and, when present, belongs to the commitment's client. A role is descriptive; authority is separate.

**Reasoning:** The commitment is not merely a document or a collection of deliverables. It is the continuing record around which execution, requests and commercial decisions are organized.

**Commitment connection:** Every later domain record will reference a commitment.

**Decisions register**

| ID       | Decision                                                                                                               | Status   |
| -------- | ---------------------------------------------------------------------------------------------------------------------- | -------- |
| M2.1-D01 | Commitment is the central domain root for the delivery relationship.                                                   | Accepted |
| M2.1-D02 | Every commitment belongs to one workspace.                                                                             | Proposed |
| M2.1-D03 | A commitment references its client and records its relevant participants.                                              | Proposed |
| M2.1-D04 | Commitment lifecycle state is distinct from request and proposal states.                                               | Proposed |
| M2.1-D05 | A commitment may not be treated as established until its required baseline information has been recorded and verified. | Proposed |

#### **2.2 — Original baseline**

**Goal:** Preserve a reliable record of the original agreed terms.

**Approach:** Represent the baseline as a distinct, preserved record containing the terms that define the original commitment. Establish the baseline through a deliberate establishment operation rather than treating every draft edit as a historical agreement.

**Reasoning:** A mutable commitment record is insufficient. We need to distinguish what was initially agreed from what became true later.

**Commitment connection:** The baseline becomes the reference point for scope interpretation, changes and final reconciliation.

**Decisions register**

| ID       | Decision                                                                                                                 | Status   |
| -------- | ------------------------------------------------------------------------------------------------------------------------ | -------- |
| M2.2-D01 | Original baseline is preserved and cannot be silently overwritten.                                                       | Accepted |
| M2.2-D02 | Draft editing is separate from baseline establishment.                                                                   | Proposed |
| M2.2-D03 | Establishment records when the baseline became authoritative in Figtree.                                                 | Proposed |
| M2.2-D04 | The baseline preserves the relevant terms as they existed at establishment, not live references to mutable catalog data. | Accepted |
| M2.2-D05 | Corrections to established baseline information must be traceable rather than silently replacing historical values.      | Proposed |

#### **2.3 — Scope and exclusions**

**Goal:** Describe what the provider has promised and what is explicitly outside the commitment.

**Approach:** Structure scope into meaningful items, with descriptions and boundaries. Capture exclusions as first-class information rather than relying on users to infer them from what is absent.

**Reasoning:** Scope creep is difficult to identify when the original agreement is vague. Figtree must preserve enough detail to compare later requests against the actual commitment.

**Commitment connection:** Scope and exclusions are the primary reference for interpreting incoming requests.

**Decisions register**

| ID       | Decision                                                                                                   | Status   |
| -------- | ---------------------------------------------------------------------------------------------------------- | -------- |
| M2.3-D01 | Scope and exclusions are explicitly represented in the commitment baseline.                                | Proposed |
| M2.3-D02 | Scope items must support descriptions that communicate boundaries, not just titles.                        | Proposed |
| M2.3-D03 | The model must allow different types of deliverable-based work without hardcoding one industry's workflow. | Proposed |
| M2.3-D04 | Acceptance criteria and interpretation boundaries are captured where relevant to the specific commitment.  | Proposed |
| M2.3-D05 | Scope structure must not become a general-purpose project task manager.                                    | Proposed |

#### **2.4 — Responsibilities and dependencies**

**Goal:** Record what the provider and client must each do for delivery to proceed.

**Approach:** Represent provider responsibilities, client obligations and relevant dependencies as distinct commitment information. Capture the impact of missing or delayed responsibilities where specified.

**Reasoning:** A commitment is not only a list of things the provider must deliver. Client-supplied content, access, decisions and feedback can materially affect delivery.

**Commitment connection:** These records become the basis for understanding blockers, delays and responsibility when executing the commitment.

**Decisions register**

| ID       | Decision                                                                                                              | Status   |
| -------- | --------------------------------------------------------------------------------------------------------------------- | -------- |
| M2.4-D01 | Provider and client responsibilities are explicitly represented.                                                      | Proposed |
| M2.4-D02 | Dependencies are distinguishable from deliverables.                                                                   | Proposed |
| M2.4-D03 | Client responsibilities are not represented as provider deliverables.                                                 | Proposed |
| M2.4-D04 | Delay and impact rules follow the terms recorded in the commitment; Figtree must not invent contractual consequences. | Proposed |

#### **2.5 — Timeline and commercial terms**

**Goal:** Preserve the timing and commercial conditions under which the work was agreed.

**Approach:** Capture relevant milestones, dates, pricing structures, payment triggers, counting rules and other commercial terms supported by the specification.

**Reasoning:** Figtree's promise includes protecting profitability and schedules. A scope-only record would not be enough to explain the commercial impact of later requests.

**Commitment connection:** These terms are required for interpreting changes and producing the final commercial reconciliation.

**Decisions register**

| ID       | Decision                                                                                                       | Status   |
| -------- | -------------------------------------------------------------------------------------------------------------- | -------- |
| M2.5-D01 | Timeline and commercial terms are part of the commitment baseline.                                             | Proposed |
| M2.5-D02 | Commercial terms must support the delivery models included in the product specification.                       | Proposed |
| M2.5-D03 | Payment triggers and counting rules must be explicit where applicable.                                         | Proposed |
| M2.5-D04 | Dates and calculations are governed by deterministic application logic, not AI.                                | Accepted |
| M2.5-D05 | Currency and relevant financial values must be preserved consistently with the workspace's commercial context. | Proposed |

**Milestone 2 exit condition**

A provider can:

- Create a commitment for a client.
- Record its participants and relevant authority.
- Define scope, exclusions, responsibilities, dependencies, timeline and commercial terms.
- Review and establish the original baseline.
- Return later and retrieve exactly what was established.
- Demonstrate that changing reusable business information does not rewrite the baseline.

## **Milestone 3 — Commitment execution**

Operational foundation

### **Purpose statement**

**Goal:** Make the commitment useful after it has been established by tracking what happens during delivery.

**Approach:** Introduce agreement-level execution tracking for deliverables, client responsibilities, dependencies, blockers and milestones. Keep the execution model tied to the commitment rather than introducing a separate project-management hierarchy.

**Reasoning:** Recording a commitment is valuable, but Figtree must also represent what actually happens against it. Otherwise, the system can identify what was promised but cannot help the provider understand whether delivery is progressing within those promises.

**Connection to the commitment:** Execution is the operational view of the established commitment. It must not rewrite the baseline simply because work progresses or circumstances change.

**Boundary:** No general task management, sprint planning, team resource planning, time tracking suite or project collaboration platform.

### **Sub-milestones**

#### **3.1 — Deliverable execution**

**Goal:** Track the internal progress and completion of committed deliverables.

**Approach:** Introduce execution state for deliverables linked to the commitment. Preserve the distinction between the agreed deliverable and its current execution state.

**Reasoning:** A deliverable's description defines what was promised; its execution state describes what has happened. These are different kinds of information.

**Commitment connection:** Execution status helps the provider understand the current state of the baseline and effective commitment.

**Decisions register**

| ID       | Decision                                                                   | Status   |
| -------- | -------------------------------------------------------------------------- | -------- |
| M3.1-D01 | Execution state is separate from the baseline definition of a deliverable. | Proposed |
| M3.1-D02 | V1 completion means internal completion, not formal client acceptance.     | Accepted |
| M3.1-D03 | Deliverable execution states must be explicit and controlled.              | Proposed |
| M3.1-D04 | Execution history should preserve meaningful state transitions.            | Proposed |

#### **3.2 — Client responsibilities and blockers**

**Goal:** Make outstanding client obligations visible during delivery.

**Approach:** Track the state of client responsibilities and identify blockers that prevent or affect execution. Link them to the relevant commitment terms.

**Reasoning:** Providers need to distinguish delays caused by their own delivery from delays caused by missing client inputs or decisions.

**Commitment connection:** The system can compare actual delivery conditions with the responsibilities and dependencies established in the baseline.

**Decisions register**

| ID       | Decision                                                                                 | Status   |
| -------- | ---------------------------------------------------------------------------------------- | -------- |
| M3.2-D01 | Client obligations have execution state separate from provider deliverables.             | Proposed |
| M3.2-D02 | Blockers must be traceable to their underlying obligation or dependency where possible.  | Proposed |
| M3.2-D03 | Recording a blocker does not automatically alter the agreed timeline.                    | Proposed |
| M3.2-D04 | Figtree records delivery impact; it does not automatically assign contractual liability. | Proposed |

#### **3.3 — Milestones and timeline tracking**

**Goal:** Track progress against the commitment's agreed timeline.

**Approach:** Associate milestones with the commitment and track their current execution state. Preserve the original agreed dates separately from any subsequently confirmed recalibration.

**Reasoning:** If the system simply overwrites dates, it loses the ability to explain how and why a schedule changed.

**Commitment connection:** Timeline history is essential to understanding delivery performance and managing requested changes.

**Decisions register**

| ID       | Decision                                                                          | Status   |
| -------- | --------------------------------------------------------------------------------- | -------- |
| M3.3-D01 | Original agreed milestone dates are preserved.                                    | Proposed |
| M3.3-D02 | Execution progress and timeline recalibration are separate concepts.              | Proposed |
| M3.3-D03 | Shared timeline updates resulting from recalibration require client confirmation. | Accepted |
| M3.3-D04 | Figtree does not become a general scheduling or resource-planning system.         | Proposed |

**Milestone 3 exit condition**

A provider can:

- See the state of each committed deliverable.
- Record internal completion.
- Track outstanding client responsibilities.
- Identify blockers and dependencies.
- Track milestones against the original timeline.
- Preserve the difference between original and subsequently confirmed dates.

## **Milestone 4 — Request capture and interpretation**

Change intake

### **Purpose statement**

**Goal:** Give providers a structured way to capture client requests and understand their relationship to the existing commitment.

**Approach:** Introduce Request records associated with commitments. Capture the request, its source, supporting evidence and relevant context. Support interpretation against both the original baseline and the current effective commitment.

**Reasoning:** Scope creep often begins as an informal conversation, message or small request. If these interactions are not captured, the provider has no reliable history of what was requested or how it was assessed.

**Connection to the commitment:** The commitment provides the reference against which requests are interpreted. A request itself must never silently modify that commitment.

**Boundary:** No general customer support ticketing system, shared inbox replacement or automated client communication platform.

### **Sub-milestones**

#### **4.1 — Request records**

**Goal:** Capture incoming requests as explicit domain records.

**Approach:** Create a request associated with a commitment, recording its description, source, relevant participant, timestamp and supporting evidence.

**Reasoning:** A request should remain identifiable even if the original communication channel is external or the conversation evolves.

**Commitment connection:** Every request must be understood in relation to a specific commitment.

**Decisions register**

| ID       | Decision                                                              | Status   |
| -------- | --------------------------------------------------------------------- | -------- |
| M4.1-D01 | A Request is a distinct domain resource associated with a commitment. | Proposed |
| M4.1-D02 | Requests preserve their source and relevant evidence.                 | Proposed |
| M4.1-D03 | Requests do not directly modify the baseline or Living Agreement.     | Accepted |
| M4.1-D04 | Request statuses are Open, Awaiting Client Approval and Resolved.     | Accepted |
| M4.1-D05 | Deferral is not a final commercial disposition.                       | Accepted |

#### **4.2 — Request interpretation**

**Goal:** Determine how a request relates to the existing commitment.

**Approach:** Provide a structured interpretation process that considers scope items, exclusions, responsibilities, dependencies, deliverables and relevant changes already incorporated into the effective commitment.

**Reasoning:** A request cannot be assessed reliably by looking only at its wording. It must be compared with what the provider actually agreed to deliver.

**Commitment connection:** Interpretation is the point at which the commitment becomes an active reference for commercial decisions.

**Decisions register**

| ID       | Decision                                                                                            | Status   |
| -------- | --------------------------------------------------------------------------------------------------- | -------- |
| M4.2-D01 | Interpretation considers the effective commitment, while retaining access to the original baseline. | Proposed |
| M4.2-D02 | Clarification is an intermediate interpretation state, not a final disposition.                     | Accepted |
| M4.2-D03 | Scope comparison is on-demand AI assistance, not autonomous decision-making.                        | Accepted |
| M4.2-D04 | AI interpretation does not change request, proposal or commitment state.                            | Accepted |
| M4.2-D05 | Final commercial disposition remains an explicit provider decision.                                 | Proposed |

#### **4.3 — Evidence and communication context**

**Goal:** Preserve the information needed to understand why a request was interpreted or resolved in a particular way.

**Approach:** Associate relevant messages, documents, notes and evidence with requests and subsequent decisions.

**Reasoning:** A decision without context is difficult to explain later. However, Figtree does not need to own every communication or become a document-management platform.

**Commitment connection:** Evidence helps explain the history of requests and the decisions that affect the effective commitment.

**Decisions register**

| ID       | Decision                                                                                                | Status   |
| -------- | ------------------------------------------------------------------------------------------------------- | -------- |
| M4.3-D01 | Evidence is associated with the relevant domain record.                                                 | Proposed |
| M4.3-D02 | Figtree stores relevant evidence rather than attempting to replace all external communication channels. | Proposed |
| M4.3-D03 | AI extraction and gap detection may assist evidence processing.                                         | Accepted |
| M4.3-D04 | Extracted information must be distinguishable from verified or authorized information.                  | Proposed |

**Milestone 4 exit condition**

A provider can:

- Capture a request against a commitment.
- Identify its source and relevant participant.
- Preserve supporting evidence.
- Compare the request against the effective commitment.
- Record an interpretation without changing the commitment.
- Keep the request open until it is explicitly resolved.

## **Milestone 5 — Change management**

Commercial control

### **Purpose statement**

**Goal:** Allow providers to resolve requests through explicit commercial decisions and controlled approval workflows.

**Approach:** Introduce proposals, dispositions, internal authorization, client approval and change incorporation. Keep the request, proposal, approval and incorporated change as distinguishable records and operations.

**Reasoning:** This is where Figtree directly protects profitability and delivery schedules. A request should not become additional work merely because it was discussed, and a proposal should not become part of the commitment merely because it was created or sent.

**Connection to the commitment:** Change management controls how the effective commitment evolves while preserving the original baseline and complete history.

**Boundary:** No general e-signature product, legal contract drafting system or automated legal determination.

### **Sub-milestones**

#### **5.1 — Proposals**

**Goal:** Represent a proposed commercial resolution to a request.

**Approach:** Create Proposal records linked to requests. Support the specified proposal statuses and record the commercial terms and validity conditions where applicable.

**Reasoning:** A request describes what someone wants. A proposal describes what the provider is willing to offer in response.

**Commitment connection:** Proposals are potential changes to the effective commitment, not changes themselves.

**Decisions register**

| ID       | Decision                                                                              | Status   |
| -------- | ------------------------------------------------------------------------------------- | -------- |
| M5.1-D01 | Proposal is a separate record from Request.                                           | Proposed |
| M5.1-D02 | Proposal statuses are Pending, Approved, Rejected, Withdrawn and Expired.             | Accepted |
| M5.1-D03 | Automatic expiry requires an explicit validity deadline.                              | Accepted |
| M5.1-D04 | Rejected, withdrawn and expired proposals do not alter the Living Agreement.          | Accepted |
| M5.1-D05 | A rejected or expired proposal does not automatically resolve its underlying request. | Accepted |

#### **5.2 — Commercial dispositions**

**Goal:** Record how the provider has decided to resolve a request commercially.

**Approach:** Support the accepted final dispositions: Paid Addition, Goodwill ($0), Scope Swap, Confirmed In-Scope and Declined. Enforce the different requirements associated with each disposition.

**Reasoning:** Different decisions have different consequences. A paid addition is not the same as confirming existing scope, and goodwill is not the same as declining work.

**Commitment connection:** The disposition determines whether the request results in a change to the effective commitment, requires authorization or simply records an interpretation or internal decision.

**Decisions register**

| ID       | Decision                                                                           | Status   |
| -------- | ---------------------------------------------------------------------------------- | -------- |
| M5.2-D01 | Final commercial dispositions use the five accepted categories.                    | Accepted |
| M5.2-D02 | Paid Addition requires client approval before incorporation.                       | Accepted |
| M5.2-D03 | Scope Swap requires client approval before incorporation.                          | Accepted |
| M5.2-D04 | Goodwill ($0) requires internal authorization; client acknowledgement is optional. | Accepted |
| M5.2-D05 | Confirmed In-Scope does not authorize a change to the commitment.                  | Accepted |
| M5.2-D06 | Declined is an internal decision that can be recorded immediately.                 | Accepted |

#### **5.3 — Authorization and approval**

**Goal:** Record the authorization required before a proposed change becomes part of the effective commitment.

**Approach:** Implement internal authorization and client approval as explicit records with relevant actors, timestamps, decisions and supporting evidence.

**Reasoning:** An approval is not just a boolean field. Figtree must preserve who approved what, in which context, and whether the approval satisfied the conditions for incorporation.

**Commitment connection:** Approval is the gate between a proposed change and an incorporated change.

**Decisions register**

| ID       | Decision                                                                                                                   | Status   |
| -------- | -------------------------------------------------------------------------------------------------------------------------- | -------- |
| M5.3-D01 | Internal authorization and client approval are distinct concepts.                                                          | Proposed |
| M5.3-D02 | Client silence never constitutes approval.                                                                                 | Accepted |
| M5.3-D03 | Client approval represents commercial authorization/alignment, not automatically a legally enforceable contract amendment. | Accepted |
| M5.3-D04 | Approval records preserve the actor, decision, timestamp and relevant context.                                             | Proposed |
| M5.3-D05 | Approval requirements depend on the disposition being processed.                                                           | Proposed |

#### **5.4 — Change incorporation**

**Goal:** Incorporate authorized changes into the effective commitment without modifying the original baseline.

**Approach:** Create distinct change records that describe the incorporated modification, link them to the relevant request and proposal, and preserve the authorization evidence. The Living Agreement then reflects the baseline plus incorporated changes.

**Reasoning:** Approval and incorporation must not be conflated. The system needs an explicit, traceable operation that changes the effective commitment only after all required conditions are satisfied.

**Commitment connection:** This is the mechanism through which the commitment evolves.

**Decisions register**

| ID       | Decision                                                                            | Status   |
| -------- | ----------------------------------------------------------------------------------- | -------- |
| M5.4-D01 | Incorporated changes are recorded separately from the original baseline.            | Accepted |
| M5.4-D02 | Approval alone does not silently rewrite the baseline.                              | Accepted |
| M5.4-D03 | Incorporation requires satisfaction of the applicable authorization conditions.     | Proposed |
| M5.4-D04 | Every incorporated change references its originating request and relevant proposal. | Proposed |
| M5.4-D05 | Effective commitment changes must be traceable and reproducible.                    | Proposed |

#### **5.5 — Timeline recalibration**

**Goal:** Manage changes to delivery expectations when a request or other event affects the timeline.

**Approach:** Record proposed recalibration separately from the original schedule. Require client confirmation before updating the shared timeline.

**Reasoning:** A provider should not lose the original delivery expectation simply because a revised date is being discussed.

**Commitment connection:** Timeline changes affect the effective commitment and therefore require the same discipline as other changes.

**Decisions register**

| ID       | Decision                                                                                                     | Status   |
| -------- | ------------------------------------------------------------------------------------------------------------ | -------- |
| M5.5-D01 | Original agreed timeline remains historically preserved.                                                     | Proposed |
| M5.5-D02 | Proposed recalibration is distinct from confirmed recalibration.                                             | Proposed |
| M5.5-D03 | Shared timeline updates require client confirmation.                                                         | Accepted |
| M5.5-D04 | Figtree records the recalibration and its basis rather than automatically determining contractual liability. | Proposed |

**Milestone 5 exit condition**

A provider can:

- Create a proposal in response to a request.
- Record its validity and commercial terms.
- Resolve a request using an accepted disposition.
- Enforce the relevant internal authorization and client approval requirements.
- Incorporate approved changes into the effective commitment.
- Preserve the original baseline and change history.
- Recalibrate a timeline only after the required client confirmation.

## **Milestone 6 — Living Agreement and Scope Log**

Authoritative record

### **Purpose statement**

**Goal:** Present the current effective commitment and its complete change history in a coherent, understandable form.

**Approach:** Build the Living Agreement as the authoritative shared view of the effective commitment, derived from the original baseline and incorporated changes. Build the Scope Log as the chronological and contextual presentation of requests, interpretations, proposals, decisions, approvals and incorporated changes.

**Reasoning:** Having accurate records in the database is not enough. Users need to understand what they are currently committed to, how that differs from the original agreement, and why those differences occurred. These views must be consistent with the underlying domain records.

**Connection to the commitment:** This milestone makes the commitment's current state and history understandable to both the provider and relevant participants.

**Boundary:** No general document management system, client portal suite or configurable reporting platform. The Living Agreement is not an independent editable copy of the commitment.

### **Sub-milestones**

#### **6.1 — Effective commitment projection**

**Goal:** Produce an accurate representation of the current commitment.

**Approach:** Combine the original baseline with all valid incorporated changes to determine the effective scope, responsibilities, dependencies, timeline and commercial terms.

**Reasoning:** Users should not have to mentally combine the original agreement with a collection of amendments. The system should produce the current state reliably.

**Commitment connection:** This is the current authoritative representation of what the provider and client are working under.

**Decisions register**

| ID       | Decision                                                                                             | Status   |
| -------- | ---------------------------------------------------------------------------------------------------- | -------- |
| M6.1-D01 | Living Agreement represents the current effective commitment.                                        | Accepted |
| M6.1-D02 | It is derived from the original baseline and incorporated changes.                                   | Proposed |
| M6.1-D03 | Rejected, withdrawn, expired or unincorporated proposals are excluded from the effective commitment. | Accepted |
| M6.1-D04 | The Living Agreement is not independently editable in a way that bypasses domain workflows.          | Proposed |
| M6.1-D05 | The projection must be reproducible from its underlying records.                                     | Proposed |

#### **6.2 — Scope Log**

**Goal:** Provide one coherent history of how requests and commercial decisions have been handled.

**Approach:** Present relevant records chronologically and contextually, linking requests to interpretations, proposals, decisions, approvals and incorporated changes.

**Reasoning:** The user needs to understand not just what changed, but why. A flat activity feed is insufficient if it cannot explain the relationships between records.

**Commitment connection:** The Scope Log explains the evolution of the commitment without replacing the underlying records.

**Decisions register**

| ID       | Decision                                                                          | Status   |
| -------- | --------------------------------------------------------------------------------- | -------- |
| M6.2-D01 | Scope Log is a centralized presentation of change-related records.                | Accepted |
| M6.2-D02 | Scope Log entries reference their underlying domain records.                      | Proposed |
| M6.2-D03 | The log must preserve meaningful chronological ordering.                          | Proposed |
| M6.2-D04 | The log must distinguish requests, decisions, approvals and incorporated changes. | Proposed |
| M6.2-D05 | Scope Log is not a second independently editable source of truth.                 | Proposed |

#### **6.3 — Shared visibility**

**Goal:** Make the relevant commitment information understandable and accessible to the appropriate parties.

**Approach:** Present the Living Agreement and relevant history through appropriate workspace and client-facing access boundaries. Only expose information intended for the relevant audience.

**Reasoning:** A shared commitment record is valuable only if the people involved can understand what it says. But internal deliberations, notes and authorization information may not all be appropriate for client visibility.

**Commitment connection:** The Living Agreement communicates the effective commitment; the Scope Log provides the supporting history where appropriate.

**Decisions register**

| ID       | Decision                                                                                           | Status   |
| -------- | -------------------------------------------------------------------------------------------------- | -------- |
| M6.3-D01 | Shared visibility is distinct from internal workspace visibility.                                  | Proposed |
| M6.3-D02 | Client-facing views must expose only information intended for that audience.                       | Proposed |
| M6.3-D03 | Internal notes and deliberations are not automatically shared.                                     | Proposed |
| M6.3-D04 | The shared record must clearly distinguish established terms from pending proposals and decisions. | Proposed |

**Milestone 6 exit condition**

A provider can:

- View the current effective commitment in one coherent place.
- Understand how it differs from the original baseline.
- Inspect the changes that produced the current state.
- Trace each change to its request, proposal and authorization evidence.
- Distinguish established terms from pending or rejected proposals.
- Share the appropriate commitment information without exposing internal-only records.

## **Milestone 7 — Final Commercial Reconciliation**

Lifecycle completion

### **Purpose statement**

**Goal:** Allow a provider to establish and preserve the final commercial outcome of a commitment.

**Approach:** Build a reconciliation process that uses the original baseline, incorporated changes, commercial dispositions and relevant execution information to produce a final commercial record.

**Reasoning:** Figtree's purpose is not only to prevent unmanaged scope changes while work is ongoing. It must also help the provider understand what happened commercially by the end of the relationship. Reconciliation completes the commitment lifecycle.

**Connection to the commitment:** Reconciliation is the final accounting of the commitment's commercial history. It should be explainable from the records already maintained throughout the lifecycle.

**Boundary:** No general invoicing, payment processing, bookkeeping, tax reporting or accounting platform.

### **Sub-milestones**

#### **7.1 — Reconciliation inputs**

**Goal:** Identify the records and values needed to establish the final commercial position.

**Approach:** Gather relevant baseline terms, incorporated changes, commercial dispositions, payment triggers and outstanding commercial obligations.

**Reasoning:** Reconciliation should not depend on users manually reconstructing the commitment from scattered notes and proposals.

**Commitment connection:** All reconciliation inputs should trace back to the commitment and its recorded history.

**Decisions register**

| ID       | Decision                                                                                      | Status   |
| -------- | --------------------------------------------------------------------------------------------- | -------- |
| M7.1-D01 | Reconciliation is based on the commitment and its incorporated changes.                       | Proposed |
| M7.1-D02 | Rejected, withdrawn and expired proposals are not treated as incorporated commercial changes. | Accepted |
| M7.1-D03 | Goodwill and scope swaps must be represented distinctly from paid additions.                  | Accepted |
| M7.1-D04 | Outstanding amounts and obligations must be distinguishable from settled items.               | Proposed |
| M7.1-D05 | Reconciliation calculations are deterministic and traceable.                                  | Accepted |

#### **7.2 — Final commercial position**

**Goal:** Present the final commercial result of the commitment.

**Approach:** Calculate and present the final position from the recorded commercial terms and changes. Identify relevant additions, adjustments, outstanding amounts and other applicable outcomes.

**Reasoning:** The final result should be explainable, not simply entered as an arbitrary number.

**Commitment connection:** The reconciliation shows the commercial consequences of the commitment's entire history.

**Decisions register**

| ID       | Decision                                                                                                                              | Status   |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| M7.2-D01 | Final commercial position is derived from recorded commitment information.                                                            | Proposed |
| M7.2-D02 | Every material adjustment must be traceable to its source record.                                                                     | Proposed |
| M7.2-D03 | Reconciliation must preserve the distinction between agreed amounts and actual payment status where payment information is available. | Proposed |
| M7.2-D04 | Figtree does not become the system that processes or settles payments.                                                                | Proposed |

#### **7.3 — Reconciliation record and closure**

**Goal:** Preserve the final outcome and close the commitment lifecycle.

**Approach:** Create a final reconciliation record containing the outcome, relevant calculations, supporting references and closure information. Keep the historical commitment and its records accessible after closure.

**Reasoning:** Closing a commitment must not mean deleting or hiding its history. The final record should be a reliable reference if a question arises later.

**Commitment connection:** This is the final record of what was promised, what changed, what was delivered or remained outstanding, and what the commercial result was.

**Decisions register**

| ID       | Decision                                                        | Status   |
| -------- | --------------------------------------------------------------- | -------- |
| M7.3-D01 | Final Commercial Reconciliation is included in V1.              | Accepted |
| M7.3-D02 | A completed reconciliation is preserved as a historical record. | Proposed |
| M7.3-D03 | Closing a commitment does not delete its underlying history.    | Proposed |
| M7.3-D04 | Advanced reporting and portfolio analytics remain deferred.     | Accepted |

**Milestone 7 exit condition**

A provider can:

- Review the original commercial terms.
- Account for incorporated changes and dispositions.
- Identify outstanding commercial items.
- Produce an explainable final commercial position.
- Preserve the reconciliation record.
- Close the commitment without losing its history.

## **3. Cross-milestone decisions register**

Some decisions affect more than one milestone. Rather than repeating them inconsistently, we should maintain a small set of architectural principles that every milestone must respect.

Tracked in [`decisions.md`](decisions.md), section Cross-cutting.

## **4. How we will manage implementation from here**

I suggest we follow these rules throughout the build.

**Rule 1 — One milestone at a time.**

We do not start implementing Milestone 3 while Milestone 2 still has unresolved foundational decisions, unless there is a specific dependency that justifies doing so.

**Rule 2 — Review before implementation.**

At the beginning of each milestone, we review its purpose statement, scope and decisions register. You can challenge my recommendations, request a second opinion, or accept them. Once accepted, we move on.

**Rule 3 — Sub-milestones are implementation units.**

Each sub-milestone should have its own:

- Goal and approach.
- Decisions register.
- Domain/data responsibilities.
- Implementation tasks.
- Acceptance criteria.

This gives us a manageable unit of work without losing sight of the larger milestone.

**Rule 4 — Exit conditions determine completion.**

We do not declare a milestone complete just because its pages or database tables exist. Its exit condition must actually be satisfied.

**Rule 5 — No speculative infrastructure.**

We implement what the current milestone needs. We consider future requirements when making architectural decisions, but we do not build hypothetical systems just because they might become useful later.

**Rule 6 — Keep the registers current.**

When we accept, reject, or defer a decision, we update its status. If implementation reveals a genuine reason to change an accepted decision, we record the reason and consequences rather than quietly changing direction.

## **5. Where we stand**

## **Implementation roadmap**

Sequence — decisions reviewed milestone by milestone

**01**

**Workspace and client foundation**

Business boundary, clients, people and contacts

In progress

**02**

**Commitment establishment**

Commitment identity, baseline, scope and terms

Planned

**03**

**Commitment execution**

Deliverables, responsibilities, dependencies and milestones

Planned

**04**

**Request capture and interpretation**

Requests, evidence and scope interpretation

Planned

**05**

**Change management**

Proposals, dispositions, approvals and incorporation

Planned

**06**

**Living Agreement and Scope Log**

Effective commitment and traceable history

Planned

**07**

**Final Commercial Reconciliation**

Final commercial position and closure

Planned

One important clarification: the Accepted entries in these registers reflect decisions already established in the product direction. The Proposed entries are implementation recommendations, not decisions I am claiming you have already approved.

## **6. Open questions**

- **Business entity.** Multi-country entity types and identifiers, and the relationship with Stripe. To be settled
  before commitments snapshot the provider's identity.
- **Client access (Milestones 2 to 5).** Link recipients and verification, identity snapshots on approvals, revoking
  access when a contact is archived, and how an individual client's authority is granted.

## **7. Current position**

| Sub-milestone                      | App repo PRs                                                | Status      |
| ---------------------------------- | ----------------------------------------------------------- | ----------- |
| 1.1 Workspace as business boundary | [#41](https://github.com/jeanmako/figtree/pull/41)          | complete    |
| 1.2 Client management              | [#50](https://github.com/jeanmako/figtree/pull/50) (schema) | in progress |
| 1.3 People and contacts            | [#50](https://github.com/jeanmako/figtree/pull/50) (schema) | in progress |
