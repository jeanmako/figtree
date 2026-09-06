# Figtree

**The Operating System for Independent Service Businesses.**

Figtree helps independent service providers turn client work into profitable, controlled businesses—from the moment a client says “yes” to the moment the work is delivered and paid for.

We are building the **Shopify for Services**. While Shopify provides the infrastructure for merchants to sell products, Figtree provides the infrastructure for service providers to sell, execute, and collect revenue on their time and expertise.

---

## The North Star

**GSV Collected (Gross Service Volume).**
Every feature we build, every line of code we write, and every UI decision we make must answer one question: _Does this increase the amount of money our users successfully collect from their clients?_

---

## Core Domain Model

Figtree is not a CRM, and it is not a project management tool. It is a **commercial execution engine**. Our architecture is built around three core entities:

### 1. The Business (Tenant)

The top-level entity representing the service provider's company. It holds the "DNA" of the business: branding, financial defaults (payment schedules, late fees), legal boundaries (T&Cs), and tax settings. These settings cascade down to all Packages and Engagements.

### 2. The Package (The Blueprint)

A highly structured, reusable template for a service offering. It is not just a name and a price; it is a complete operational blueprint containing:

- **Commercial Layer:** Pricing, payment schedules, and add-ons.
- **Operational Layer:** Milestones, deliverables, and client input dependencies.
- **Boundary Layer:** Explicit scope allowances (e.g., "Max 2 revisions") and exclusions.

### 3. The Engagement (The Instance & North Star Object)

The gravitational center of the application. When a client signs a proposal based on a Package, an `Engagement` is created. It is a strict **State Machine** that moves through the following phases:
`Draft` ️ `Awaiting Deposit` ➡️ `Active` ➡️ `On Hold (Scope Creep)` ➡️ `Awaiting Final Payment` ➡️ `Completed & Paid`.

---

## 🛡️ The Killer Feature: The Scope Engine

Service businesses lose money to "scope creep"—the awkward, unbillable requests for "just one more tweak." Figtree mathematically enforces scope.

- **Allowances vs. Consumption:** We track what was promised (Allowances) against what is happening (Consumption).
- **Automated Change Orders:** When a client requests work that exceeds the allowance (e.g., a 3rd revision on a 2-revision package), the provider clicks the **Scope Creep Button**.
- **The Enforcement:** Figtree automatically generates a micro-invoice (Change Order), pauses the Engagement state machine, and gates further work until the client pays.

---

## ⚙️ Key Features

### Financial Engine (Figtree Payments)

- **Stripe Connect Integration:** Native payment processing with automated split-routing (future).
- **Deliverable Gating (The Kill Switch):** Final assets in the Client Portal are watermarked/locked. A Stripe webhook instantly unlocks the high-res files the millisecond the final invoice is paid.
- **Automated Dunning:** The "bad cop" system. Automated, escalating email/SMS sequences for overdue invoices.

### Client Experience

- **Branded Client Portal:** A secure, white-labeled environment for clients to sign contracts, pay invoices, leave structured feedback, and download deliverables.
- **Structured Feedback Loop:** Replaces messy email threads with UI-bound annotations tied directly to specific milestones.

---

## 🏗️ Technical Architecture

Figtree is built as an **API-first, dual-gateway platform** designed to scale from a solo freelancer to a 50-person agency, and eventually support a third-party App Store ecosystem.

### The Three-Layer Architecture

1.  **API Gateways (The Entry Points):**
    - **Internal:** `tRPC` for maximum velocity and end-to-end type safety within our monorepo.
    - **External:** `GraphQL` (via Mercurius) for the public App Store and third-party integrations.
2.  **Service Layer (The Brain):** Pure TypeScript business logic (e.g., `EngagementService.triggerScopeCreep()`). It is completely agnostic to HTTP, tRPC, or GraphQL.
3.  **Data Layer (The Memory):** `Drizzle ORM` interacting with `PostgreSQL`.

### The Template vs. Instance Pattern

To ensure data integrity, we never share database rows between a `Package` (Template) and an `Engagement` (Instance). When an Engagement is created, we execute an atomic transaction to **snapshot** the milestones, requirements, and financial rules from the Package into the Engagement tables. This allows the Engagement to diverge (e.g., custom due dates) without corrupting the master Package.

---

## 💻 Tech Stack

- **Frontend:** Next.js (App Router, React Server Components), Tailwind CSS, shadcn/ui.
- **Backend Framework:** Fastify (Node.js).
- **Internal API:** tRPC + React Query.
- **External API:** GraphQL (Mercurius + Pothos code-first schema).
- **Database:** PostgreSQL.
- **ORM:** Drizzle ORM (Chosen for strict transaction control, raw SQL power, and native JSONB support for Metafields).
- **Authentication:** Better Auth.
- **File Storage:** Cloudflare R2 / AWS S3 (Presigned URL uploads).
- **Background Jobs:** Inngest / Trigger.dev (For dunning emails, webhook retries, and state transitions).

---

## 🗺️ Roadmap

### Phase 1: The Core (Day 1)

- Business Settings & Stripe Connect Onboarding.
- Package Builder & Scope Allowances.
- Engagement State Machine & Proposal Generation.
- Figtree Payments (Invoicing, Checkout, Dunning).
- Client Portal & Deliverable Gating.

### Phase 2: The Ecosystem (Year 2)

- Launch the Figtree App Store (GraphQL API & OAuth 2.0).
- App-Owned Metafields for third-party extensibility.
- Zapier/Make native integrations.

### Phase 3: The Upmarket Play (Figtree Pro)

- Multi-brand architecture (Agency mode).
- Granular RBAC (Role-Based Access Control) & Capacity Planning.
- Advanced Retainer Engine (Hour tracking, rollovers, overage billing).
- Automated Subcontractor Split Payments.

---

## Contributing

Figtree is currently in private development. If you are contributing to this codebase, remember: **We do not build features that do not serve the North Star.** If a feature does not help a service provider get paid faster, safer, or more predictably, it belongs in the backlog.

_For internal engineering guidelines, API schema definitions, and Figma design files, please refer to the internal wiki._

---

_Built with precision for the independent economy._
