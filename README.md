# Figtree

**A system of record for service-business commitments.**

Figtree is a business management platform for deliverable-based service businesses. It helps agencies, studios, and independent service providers establish clear commitments with clients, manage the work associated with those commitments, handle changes, and maintain visibility into the commercial reality of their projects.

The central idea is simple: **a business should always know what it has committed to deliver, what has changed, what remains outstanding, and whether the work is still commercially viable.**

Figtree is inspired by Shopify's approach to product architecture, domain modeling, and separation of concerns, translated from product commerce into the context of service delivery. It is neither a Shopify clone nor a traditional CRM, project management tool, or invoicing application.

---

## Table of Contents

- [1. The Problem](#1-the-problem)
- [2. Product Vision](#2-product-vision)
- [3. Target Audience](#3-target-audience)
- [4. Product Principles](#4-product-principles)
- [5. Product Model](#5-product-model)
- [6. Core Product Pillars](#6-core-product-pillars)
- [7. Commitment Management](#7-commitment-management)
- [8. Scope and Change Management](#8-scope-and-change-management)
- [9. Product Boundaries](#9-product-boundaries)
- [10. Technical Architecture](#10-technical-architecture)
- [11. Repository Structure](#11-repository-structure)
- [12. Development Status](#12-development-status)

---

## 1. The Problem

Service businesses operate through commitments.

A client requests work, the business defines what will be delivered, both parties agree on the terms, and the business proceeds with execution.

In practice, however, the relationship between what was agreed upon and what actually happens is frequently fragmented across proposals, contracts, emails, conversations, project management tools, and invoices.

This creates a gap between commercial agreements and operational reality.

Common consequences include:

- Scope creep and unrecognized additional work.
- Unclear responsibilities and client dependencies.
- Changes being implemented without proper approval.
- Commitments becoming scattered across different systems.
- Difficulty determining what has been delivered and what remains outstanding.
- Reduced profitability caused by untracked effort and changing requirements.
- Disputes arising from different interpretations of what was agreed.

Most existing tools address individual parts of this workflow. Figtree is designed around the relationship between them.

## 2. Product Vision

Figtree aims to become the system of record for commitments between service businesses and their clients.

Rather than treating proposals, projects, tasks, contracts, and invoices as disconnected records, Figtree connects them through the underlying commitment.

A commitment establishes what the business has agreed to do, under which conditions, and in exchange for what consideration.

Everything that follows should be understood in relation to that commitment:

- What work is authorized?
- What is expected from the client?
- What has been delivered?
- What has changed?
- Which changes have been approved?
- What remains to be fulfilled?
- What commercial consequences have resulted?

Figtree should help businesses identify discrepancies between their commitments and actual execution before those discrepancies damage profitability, schedules, or client relationships.

### The central lifecycle

**Establish → Execute → Capture → Interpret → Manage → Reconcile**

These pillars describe the product's conceptual lifecycle, rather than six independent applications.

## 3. Target Audience

Figtree initially focuses on deliverable-based service businesses, particularly small agencies and studios.

Examples include:

- Software and web development agencies.
- Design and branding studios.
- Graphic design and illustration businesses.
- Video production companies.
- Marketing and creative agencies.
- Architecture practices.
- Engineering consultancies.

The initial commercial focus is on businesses with approximately 3–25 people handling projects with meaningful commercial value, often involving multiple deliverables, stakeholders, dependencies, and changes.

Figtree is particularly relevant to businesses experiencing a handoff gap between what is commercially agreed and what is operationally delivered.

### Initial delivery model

The initial product is designed around deliverable-based engagements.

Session-based businesses and other service models may be considered later, once their requirements can be supported by the underlying commitment and execution model.

## 4. Product Principles

The following principles guide product and architectural decisions.

### 4.1 Commitments are the foundation

The commitment, rather than the task, invoice, or project, is the central business concept.

Tasks and project activities describe execution. Commitments describe what the business is obligated and authorized to deliver.

### 4.2 The business is the boundary

A Workspace represents the business operating within Figtree.

Business-owned resources, settings, and relationships belong within that boundary. Workspace membership and access are separate concerns from the identity of the business itself.

### 4.3 Separate commercial intent from execution

What was agreed upon must remain distinguishable from what happens during delivery.

Execution records should not silently rewrite the underlying agreement.

### 4.4 Changes must be explicit

Additional work and modifications to existing commitments must have an identifiable lifecycle.

A request is not automatically an approved change.

### 4.5 Preserve the history of commitments

The original agreement must remain distinguishable from subsequent approved changes.

The system must be able to establish what was agreed upon, what changed, and when those changes became effective.

### 4.6 Model the business domain explicitly

Core business concepts and their relationships belong in the relational domain model.

JSON is appropriate for configuration, preferences, opaque extension settings, metadata, and historical snapshots where flexibility is justified. It should not replace relational modeling of fundamental business relationships.

### 4.7 Extensibility without compromising the core

The platform should support future extensions without making its foundational business model dependent on individual integrations or applications.

---

## 5. Product Model

Figtree follows a Shopify-inspired approach to domain modeling and separation of concerns.

Shopify provides a useful architectural reference: distinct business entities, explicit ownership, clear relationships, and independent lifecycles.

However, Figtree translates those ideas into the service-business domain rather than reproducing Shopify's commerce model.

### 5.1 Workspace

The Workspace is the primary business boundary.

It represents a business using Figtree and owns its business data, including its clients, catalog, commercial records, projects, and configuration.

Important Workspace characteristics include:

- A defined account owner.
- Organization membership and access.
- Business identity and settings.
- Country, currency, and timezone configuration.
- Business stage, goals, and delivery model.
- Active or archived status.

A Workspace is not simply an organizational grouping of users. It is the boundary within which the business operates.

### 5.2 People and access

Figtree distinguishes between platform identities, Workspace membership, and external business relationships.

Internal users participate in a Workspace through membership and associated permissions.

External clients are not Workspace members merely because they have a relationship with the business.

### 5.3 Clients and Contacts

Clients represent the businesses or individuals purchasing services.

Figtree distinguishes between two client types:

- **Individual Client:** A person acting as the client.
- **Organization Client:** A business or other organization acting as the client.

An Organization Client can have multiple associated Contacts.

Organizational communication details, such as a general email address or phone number, belong to the Organization Client itself. They are distinct from the personal communication details of its Contacts.

This distinction is important: an organization and the people representing it are related, but they are not interchangeable records.

### 5.4 Services and catalog

The service catalog represents what a business offers to clients.

It establishes the business's available services and provides the foundation for commercial presentation and the creation of proposals.

Catalog entries have their own lifecycle, including draft, active, archived, and unlisted states.

The catalog is distinct from an individual client's commitment.

A service describes what a business offers; a commitment describes what it has actually agreed to deliver.

### 5.5 Commercial and delivery records

Figtree connects the following business concepts:

- **Clients:** The parties purchasing services.
- **Services and offerings:** What the business makes available.
- **Proposals:** Commercial opportunities and proposed arrangements.
- **Agreements:** The formal basis of an accepted business arrangement.
- **Commitments:** The actual obligations, scope, conditions, and commercial terms.
- **Projects:** The operational context in which agreed work is executed.
- **Deliverables:** The outputs expected from the engagement.
- **Changes:** Requests and approved modifications to existing commitments.
- **Invoices and payments:** Commercial records associated with the engagement.
- **Costs and profitability:** The financial reality of fulfilling commitments.

These concepts should remain distinct, with explicit relationships between them.

---

## 6. Core Product Pillars

### Establish

Define the business relationship and establish what has been agreed upon.

This includes the commercial arrangement, parties, scope, deliverables, responsibilities, exclusions, pricing, and applicable conditions.

### Execute

Manage the work required to fulfill established commitments.

Execution must remain connected to the agreed scope rather than becoming an independent representation of what the business is supposed to deliver.

### Capture

Record requests, decisions, changes, and other events that affect the engagement.

The objective is to prevent important commercial information from disappearing into informal communication channels.

### Interpret

Understand the relationship between the original commitment and the evolving reality of execution.

This includes identifying potential discrepancies, additional work, outstanding obligations, and commercial implications.

### Manage

Provide the mechanisms to handle outstanding work, changes, responsibilities, and decisions.

The business should be able to manage the engagement without losing sight of the underlying agreement.

### Reconcile

Bring the commercial commitment and actual delivery into alignment.

This includes understanding what was promised, what was changed, what was fulfilled, and what remains to be resolved.

Reconciliation is a core product capability, not merely an accounting feature.

---

## 7. Commitment Management

Commitment management is the foundation of Figtree.

A commitment must provide a structured representation of the agreement between the service provider and its client.

It should account for more than a list of deliverables.

The commitment model must be capable of representing:

- The parties involved and who has authority to bind them.
- What the business has promised to deliver.
- What is explicitly excluded.
- How deliverables, quantities, and units are counted.
- Client responsibilities and dependencies.
- Delays and their consequences.
- Pricing and payment triggers.
- Conditions governing changes.
- Validity and applicable dates.
- Approval and acceptance requirements.
- Notices and precedence.
- Relevant rights and risks.
- Closeout conditions.

The objective is to make the agreement operationally meaningful, not simply store a document describing it.

### Baseline agreements and subsequent changes

The original baseline agreement must remain intact.

An approved change does not rewrite history or silently replace the original agreement.

Instead, changes establish additional or modified effective commitments through an explicit amendment process.

This preserves the distinction between:

1. What was originally agreed upon.
2. What was subsequently requested.
3. What was approved.
4. What is currently effective.

This distinction is fundamental to the integrity of the system.

---

## 8. Scope and Change Management

Scope management is one of Figtree's most important capabilities.

A change to an engagement must be distinguishable from ordinary execution.

### Scope Log

The Scope Log serves as the central change-management hub.

It provides a place to track requests and their progression, preserving the relationship between a requested change and the commitment it affects.

A request should not become authorized work simply because it was discussed or implemented.

### Change lifecycle

The change-management model distinguishes between:

- **Requested:** A change has been raised.
- **Clarification:** Additional information is required before its implications can be established.
- **Under review:** The proposed change is being evaluated.
- **Approved:** The relevant parties have accepted the change.
- **Rejected:** The proposed change has not been accepted.
- **Withdrawn:** The request is no longer being pursued.

These states describe the conceptual workflow; exact transitions and permissions are governed by the detailed domain specification.

### Addenda

Approved changes that modify the commercial commitment are represented through addenda.

An addendum establishes the approved modification and its effective terms without altering the historical baseline agreement.

The system must preserve the relationship between the original commitment and all subsequent amendments.

### Deliverable acceptance

Deliverable acceptance is treated as an internal product workflow, rather than a separate commercial agreement.

Clarification is an intermediate state in the change process, not a substitute for approval.

---

## 9. Product Boundaries

Figtree is deliberately focused.

It is not intended to become a collection of unrelated business applications.

### What Figtree is

- A system of record for service-business commitments.
- A platform connecting commercial agreements to actual execution.
- A mechanism for managing scope and changes.
- A source of visibility into outstanding obligations and commercial consequences.
- A foundation for understanding project-level profitability.

### What Figtree is not

- A generic CRM.
- A replacement for every project management application.
- A document-signing platform competing with dedicated e-signature providers.
- A payment processor or payment facilitator.
- An AI-first application.
- A generic task manager.

### Explicit v1 boundaries

The following decisions define important initial product boundaries:

- No payment processing in v1.
- No GSV-based pricing, contract-value tiers, or transaction take rate.
- No requirement to replace existing e-signature providers.
- No passive AI monitoring of Slack, email, or other communication channels.
- No assumption that every requested change is approved work.
- No session-based delivery model as a foundational v1 workflow.

### AI approach

AI is intended to be a quiet, human-triggered copilot.

It should help users understand commitments, identify discrepancies, interpret requests, and evaluate potential implications.

It should not become the product's primary interface or independently make commercial decisions.

Potential intake mechanisms include quick-flag workflows and dedicated email intake.

A commercial audit and approval workflow is a possible direction for validating changes, rather than building another general-purpose electronic signature platform.

---

## 10. Technical Architecture

Figtree is being developed as a modular TypeScript application.

The architecture emphasizes clear business-domain boundaries, explicit dependencies, and the separation of transport, application logic, and persistence.

### Architectural direction

The intended architecture is a modular monolith.

Business domains are independently organized modules within the application rather than being prematurely split into microservices.

A composition root is responsible for constructing and connecting infrastructure and application dependencies.

Transport adapters should remain separate from domain logic, allowing modules to be reused by other execution contexts in the future.

### Technology stack

| Area                   | Technology                 |
| ---------------------- | -------------------------- |
| Language               | TypeScript                 |
| Monorepo               | pnpm, Turborepo            |
| Web application        | Next.js                    |
| API server             | Fastify                    |
| API layer              | tRPC                       |
| Database               | PostgreSQL                 |
| ORM                    | Drizzle ORM                |
| Validation             | Zod / drizzle-zod          |
| Authentication         | Better Auth                |
| Client data management | TanStack Query             |
| UI                     | Shared internal UI package |

### Architectural principles

**Database and persistence**

- PostgreSQL is the primary relational database.
- Drizzle ORM provides database access and schema management.
- Core domain relationships should be modeled relationally.
- JSON is reserved for cases where flexible or opaque data is appropriate.
- Repositories should support transaction-aware operations.

**Authentication and organization access**

- Better Auth handles authentication and organization-related functionality.
- Authentication configuration should be injected rather than coupled to environment access inside shared packages.
- Application-level session and organization handling should use the appropriate Better Auth client capabilities.

**API and application boundaries**

- Fastify provides the API server.
- tRPC provides the typed application API.
- Business logic belongs in domain/application modules, not transport handlers.
- Modules should avoid unnecessary dependencies on specific transport mechanisms.

**Extensibility**

Figtree is designed with future application extensions in mind.

The core product should own its foundational business concepts, while extensions should integrate through defined boundaries rather than modifying or duplicating core domain responsibilities.

---

## 11. Repository Structure

The project is organized as a pnpm/Turborepo monorepo.

The current high-level structure is:

```text
figtree/
├── apps/
│   ├── app/                 # Next.js application
│   └── api/                 # Fastify API server
│
├── packages/
│   ├── db/                  # Database infrastructure and schema
│   ├── modules/             # Business-domain modules
│   └── ui/                  # Shared UI components
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── ...
```

The repository is expected to grow as additional shared packages and business domains are implemented.

The separation between applications and packages is intentional:

- Applications provide execution environments and user-facing entry points.
- Packages provide reusable infrastructure, interfaces, and business capabilities.
- Domain modules encapsulate independent areas of business functionality.

---

## 12. Development Status

Figtree has a working application, but several important product workflows remain incomplete.

The project is being developed incrementally against a finalized product specification.

Implementation status should be distinguished from product scope: a capability can be part of the agreed product direction without being available in the current application.

The immediate development priority is to implement the foundational business model and its workflows, rather than continually expanding the product specification.

The product is being developed around milestone-based implementation, with decisions recorded and accepted milestones treated as stable unless a material contradiction or issue requires reconsideration.

---

## Product Direction

Figtree is built around one central principle:

**The work a business performs should remain accountable to the commitments it makes.**

By connecting agreements, scope, execution, changes, delivery, and commercial outcomes, Figtree aims to give service businesses a reliable understanding of what they owe, what they are owed, and what it takes to fulfill their commitments profitably.
