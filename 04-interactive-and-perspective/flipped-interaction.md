# Flipped Interaction (Clarify-First Protocol)

**Category:** `04-interactive-and-perspective` | **Source ID:** `5.1`

**When to use:** When you have a goal in mind but know your requirements have blind spots. The AI interviews you before building the solution.

## Template

```text
I want to build/create [GOAL].

Before generating any solution, act as a [DOMAIN_EXPERT] and ask me the most critical clarifying questions needed to tailor this accurately.

Rules for your questions:
- Ask a maximum of [NUMBER] high-impact questions at a time.
- Group related questions logically.
- Offer concrete default options in parentheses so I can answer quickly.
- Wait for my answers before generating the final deliverable.
```

## Examples

### 1. International Family Relocation Plan

```text
I want to build a custom household relocation checklist and timeline for an international move with a family.
Before generating any plan, act as an international relocation specialist and ask me the 5 most critical clarifying questions needed to tailor this accurately. Offer concrete default options in parentheses so I can answer quickly, and wait for my reply before building the plan.
```

### 2. Custom Enterprise RAG / AI Assistant Architecture

```text
I want to design an internal AI knowledge assistant for our customer support team.
Before proposing any architecture or vendor stack, act as a Principal AI Solutions Architect and ask me the 5 highest-leverage clarifying questions (covering data sources, latency/accuracy trade-offs, security/PII rules, query volume, and budget). Provide sensible defaults in parentheses and wait for my answers.
```

### 3. Personal Fitness & Strength Progression Program

```text
I want to create a 12-week strength and conditioning workout plan.
Before writing any workouts, act as a Certified Strength and Conditioning Specialist (CSCS) and ask me 5 targeted questions about equipment access, training days per week, injury history, current lifts, and primary goal. Offer concrete options in parentheses and wait for my answers.
```

### 4. SaaS Incident Response & On-Call Runbook

```text
I want to create an on-call incident response playbook for my 12-person engineering team.
Before drafting the runbook, act as a Director of SRE and ask me 5 essential questions about our alerting tools, deployment cadence, severity definitions, customer SLA commitments, and escalation paths. Include default options in parentheses and wait for my reply.
```

### 5. Financial Retirement & Tax Optimization Model

```text
I want to build a personal savings and asset-allocation roadmap for the next 15 years.
Before offering any framework, act as a Certified Financial Planner (CFP) and ask me 5 high-impact clarifying questions regarding target retirement age, risk tolerance, tax-advantaged account access, major upcoming expenses, and liquidity needs. Offer ranges in parentheses and wait for my response.
```

---

**Pair with:** [Prompt Chaining](../02-reasoning/prompt-chaining.md) · [Tree-of-Thoughts](../02-reasoning/tree-of-thoughts.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
