# Tree-of-Thoughts (ToT) / Multi-Branch Exploration

**Category:** `02-reasoning` | **Source ID:** `3.4`

**When to use:** Complex architectural decisions, strategic planning, or open-ended problems with multiple competing trade-offs.

## Template

```text
I need to solve: [GOAL_OR_PROBLEM].
Key constraints: [BUDGET_TIME_TECH_OR_LIMITS].

Explore 3 distinctly different approaches to solve this:
- Branch A: [CONSERVATIVE_LOW_RISK_APPROACH]
- Branch B: [BALANCED_STANDARD_APPROACH]
- Branch C: [AGGRESSIVE_INNOVATIVE_APPROACH]

For each branch, evaluate:
1. Core mechanism (how it works)
2. Key advantages
3. Failure modes or hidden costs
4. Effort-to-impact score (1-10)

Compare all three branches and recommend the single best path forward with justification.
```

## Examples

### 1. Database Batch Latency Reduction

```text
I need to solve: Reducing database query latency on our daily reporting batch job from 45 minutes to under 5 minutes.
Key constraints: Zero downtime allowed, cannot change the underlying database vendor, 2-week implementation window.
Explore 3 distinctly different approaches:
- Branch A: Query rewriting and composite index optimization only
- Branch B: Pre-aggregated materialized views / nightly staging tables
- Branch C: Parallelized chunk processing at the application worker layer
For each branch, evaluate core mechanism, advantages, failure modes, and effort-to-impact score (1-10), then recommend the single best path.
```

### 2. Monolith-to-Microservices Authentication Strategy

```text
I need to solve: Centralizing authentication and authorization across a legacy monolith and 6 new microservices.
Key constraints: Must support existing session cookies during a 6-month transition, SOC2 compliance required.
Explore 3 distinctly different approaches:
- Branch A: API Gateway token translation (session cookie -> signed JWT at edge)
- Branch B: Shared distributed session store (Redis) queried by all services
- Branch C: Full OAuth2/OIDC migration with dual-auth middleware in the monolith
For each branch, evaluate core mechanism, advantages, failure modes, and effort-to-impact score (1-10), then recommend the single best path.
```

### 3. SaaS Pricing Tier Restructuring

```text
I need to solve: Increasing net dollar retention (NDR) from 102% to 118% without triggering customer churn.
Key constraints: Must remain competitive with bottom-up PLG rivals; sales team has only 4 reps.
Explore 3 distinctly different approaches:
- Branch A: Pure seat-based pricing with annual commitment discounts
- Branch B: Hybrid base subscription + usage-based overage tiers (API calls/storage)
- Branch C: Good-Better-Best feature gating (locking SSO, audit logs, and AI features in Enterprise)
For each branch, evaluate core mechanism, advantages, failure modes, and effort-to-impact score (1-10), then recommend the single best path.
```

### 4. Enterprise Search Architecture (Keyword vs. Vector)

```text
I need to solve: Building internal search across 2 million technical PDFs, CAD notes, and support tickets.
Key constraints: High precision required for exact part numbers (e.g., "XJ-904-B"), plus conceptual Q&A.
Explore 3 distinctly different approaches:
- Branch A: Pure BM25 lexical search (Elasticsearch/OpenSearch) with synonym dictionaries
- Branch B: Pure dense vector embeddings with semantic chunking
- Branch C: Hybrid retrieval (BM25 + dense vectors) fused via Reciprocal Rank Fusion + cross-encoder reranker
For each branch, evaluate core mechanism, advantages, failure modes, and effort-to-impact score (1-10), then recommend the single best path.
```

### 5. Customer Onboarding Drop-Off Recovery

```text
I need to solve: 62% of free-trial users sign up but never complete their first data import within 24 hours.
Key constraints: Engineering can spare only 1 frontend developer for 2 sprints.
Explore 3 distinctly different approaches:
- Branch A: Interactive sample-data sandbox ("Explore with pre-loaded demo data in 1 click")
- Branch B: Guided 3-step checklist wizard with automated concierge email nudges
- Branch C: Zero-config CSV/API auto-mapper that tolerates messy column headers
For each branch, evaluate core mechanism, advantages, failure modes, and effort-to-impact score (1-10), then recommend the single best path.
```

---

**Pair with:** [Multi-Persona Debate](../04-interactive-and-perspective/multi-persona-debate.md) · [Flipped Interaction](../04-interactive-and-perspective/flipped-interaction.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
