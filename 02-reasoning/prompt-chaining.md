# Prompt Chaining (Least-to-Most Decomposition)

**Category:** `02-reasoning` | **Source ID:** `3.6`

**When to use:** Large, multi-stage deliverables (books, full applications, curricula, business plans) that lose depth if requested in a single prompt.

## Template

```text
We are building [FINAL_DELIVERABLE] in [NUMBER] sequential stages. Do NOT write the full deliverable yet.

Stage 1 (Current Step): Generate a detailed outline/architecture covering [SCOPE], identifying dependencies between sections.

[After reviewing Stage 1, follow up with:]
Stage 2: Using the approved outline, draft Section [X] following these exact specifications: [SPECS].
```

## Examples

### 1. Multi-Chapter Technical Book or Playbook

```text
Stage 1:
We are building a 6-chapter practical guide on "Modernizing Legacy Mainframe Workloads" in 4 sequential stages. Do NOT write any chapters yet.
Generate a detailed chapter-by-chapter blueprint specifying core learning objectives, real-world architecture diagrams needed, and how each chapter builds on the previous one.

Stage 2 (follow-up after approving Stage 1):
Using the approved blueprint, draft Chapter 1 (under 1,200 words) with one legacy-to-cloud comparison table, a concrete risk callout, and 3 takeaway checklist items at the end.
```

### 2. Full-Stack Web Application Build

```text
Stage 1:
We are building a task-tracking web application with role-based permissions in 4 sequential stages. Do NOT write application UI code yet.
Design the relational database schema (tables, columns, foreign keys, indexes) and list the exact REST/GraphQL API endpoints required, identifying data dependencies first.

Stage 2 (follow-up after approving Stage 1):
Using the approved schema and endpoint list, implement the backend API handlers for authentication and task CRUD operations with strict RBAC checks and typed validation errors.
```

### 3. Comprehensive Employee Onboarding Program

```text
Stage 1:
We are building a 30-60-90 day engineering onboarding playbook in 3 sequential stages. Do NOT write the daily checklists yet.
Define the core competency milestones a new engineer must achieve by Day 30, Day 60, and Day 90, along with measurable verification criteria for each milestone.

Stage 2 (follow-up after approving Stage 1):
Using the approved Day 30 milestones, draft the Week 1-4 onboarding checklist specifying exact tasks, pairing sessions, starter tickets, and owner roles.
```

### 4. Grant Proposal or Business Case

```text
Stage 1:
We are building a $250,000 community health grant proposal in 4 sequential stages. Do NOT write the full narrative yet.
Map the Problem Statement, Target Population Metrics, Intervention Logic Model, and Budget Categories so we can verify alignment with the funder's rubric before drafting prose.

Stage 2 (follow-up after approving Stage 1):
Using the approved Problem Statement and Intervention Logic Model, draft the 400-word Needs Statement citing only the verified population metrics above—no unverified estimates.
```

### 5. Automated Data Pipeline (ETL)

```text
Stage 1:
We are building a production ETL pipeline ingesting daily healthcare claims into a warehouse in 3 sequential stages. Do NOT write the transformation scripts yet.
Define the data validation rules, dead-letter queue schema for malformed records, and idempotency strategy for re-running failed daily batches.

Stage 2 (follow-up after approving Stage 1):
Using the approved validation rules and dead-letter schema, write the transformation and idempotent upsert job with line-level error logging and unit tests covering 3 malformed record cases.
```

---

**Pair with:** [Flipped Interaction](../04-interactive-and-perspective/flipped-interaction.md) · [Skeleton-of-Thought](../05-context-and-format/skeleton-of-thought.md) · [CO-STAR](../01-foundations/co-star.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
