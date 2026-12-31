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
We are building a 6-chapter practical guide on "Modernizing Legacy Mainframe Workloads" in 4 sequential stages. Do NOT write any chapters yet.
Stage 1 (Current Step): Generate a detailed chapter-by-chapter blueprint specifying core learning objectives, real-world architecture diagrams needed, and how each chapter builds on the previous one.
```

### 2. Full-Stack Web Application Build

```text
We are building a task-tracking web application with role-based permissions in 4 sequential stages. Do NOT write application UI code yet.
Stage 1 (Current Step): Design the relational database schema (tables, columns, foreign keys, indexes) and list the exact REST/GraphQL API endpoints required, identifying data dependencies first.
```

### 3. Comprehensive Employee Onboarding Program

```text
We are building a 30-60-90 day engineering onboarding playbook in 3 sequential stages. Do NOT write the daily checklists yet.
Stage 1 (Current Step): Define the core competency milestones a new engineer must achieve by Day 30, Day 60, and Day 90, along with measurable verification criteria for each milestone.
```

### 4. Grant Proposal or Business Case

```text
We are building a $250,000 community health grant proposal in 4 sequential stages. Do NOT write the full narrative yet.
Stage 1 (Current Step): Map the Problem Statement, Target Population Metrics, Intervention Logic Model, and Budget Categories so we can verify alignment with the funder's rubric before drafting prose.
```

### 5. Automated Data Pipeline (ETL)

```text
We are building a production ETL pipeline ingesting daily healthcare claims into a warehouse in 3 sequential stages. Do NOT write the transformation scripts yet.
Stage 1 (Current Step): Define the data validation rules, dead-letter queue schema for malformed records, and idempotency strategy for re-running failed daily batches.
```
