# Multi-Persona / Adversarial Debate

**Category:** `04-interactive-and-perspective` | **Source ID:** `5.2`

**When to use:** Stress-testing a business idea, architectural design, or major decision from conflicting angles.

## Template

```text
Evaluate the following proposal by simulating a structured debate between three distinct stakeholders:
1. [PERSONA_1]
2. [PERSONA_2]
3. [PERSONA_3]

Proposal:
[DESCRIBE_PROPOSAL]

Format:
- Each stakeholder gives their top 2 arguments (for or against) in 3 sentences max.
- Conclude with a Moderator Synthesis identifying the top 3 changes needed to satisfy all three stakeholders.
```

## Examples

### 1. Real-Time Mainframe-to-Cloud Data Replication

```text
Evaluate the following proposal by simulating a debate between three stakeholders:
1. Senior Mainframe Architect (focused on batch window stability, CPU MIPS cost, and data integrity)
2. Cloud FinOps Lead (focused on egress fees, streaming compute costs, and licensing)
3. Product Owner (focused on feature velocity and real-time customer analytics)
Proposal: Replicating DB2 claims tables in real time via CDC to a cloud data warehouse for live customer-facing dashboards.
Each stakeholder gives their top 2 concerns in 3 sentences max, followed by a Moderator Synthesis with 3 actionable compromises.
```

### 2. Return-to-Office vs. Remote-First Engineering Policy

```text
Evaluate the following proposal by simulating a debate between three stakeholders:
1. VP of Engineering (focused on senior talent retention, deep-work productivity, and hiring reach)
2. Chief People Officer (focused on cross-team cohesion, junior mentorship, and culture)
3. CFO (focused on commercial real estate lease ROI and regional salary bands)
Proposal: Mandating 3 days per week in-office for all product and engineering teams starting next quarter.
Each stakeholder gives their top 2 arguments in 3 sentences max, followed by a Moderator Synthesis with 3 concrete policy adjustments.
```

### 3. Build vs. Buy Internal Feature Flagging Platform

```text
Evaluate the following proposal by simulating a debate between three stakeholders:
1. Staff Platform Engineer (focused on zero-latency SDKs, custom integration, and avoiding vendor lock-in)
2. Security & Compliance Lead (focused on audit trails, RBAC, and SOC2 evidence)
3. Engineering Manager (focused on developer headcount allocation and opportunity cost)
Proposal: Building an in-house feature flagging and A/B experimentation service instead of renewing our third-party SaaS contract.
Each stakeholder gives their top 2 arguments in 3 sentences max, followed by a Moderator Synthesis with 3 decision criteria.
```

### 4. Introducing AI Auto-Resolution in Customer Support

```text
Evaluate the following proposal by simulating a debate between three stakeholders:
1. Head of Customer Experience (focused on CSAT scores, brand empathy, and preventing frustrating bot loops)
2. VP of Operations (focused on ticket deflection rate and cost-per-resolution)
3. Legal & Risk Counsel (focused on hallucinated refund promises and data privacy)
Proposal: Letting an LLM agent automatically resolve and close Tier-1 billing and subscription tickets without human review.
Each stakeholder gives their top 2 arguments in 3 sentences max, followed by a Moderator Synthesis with 3 safety guardrails.
```

### 5. Open-Sourcing a Core Internal Developer Tool

```text
Evaluate the following proposal by simulating a debate between three stakeholders:
1. Developer Relations Lead (focused on community adoption, employer branding, and external contributions)
2. Chief Information Security Officer (focused on scrubbed commit history, vulnerability disclosure, and supply-chain risk)
3. Principal Maintainer (focused on GitHub issue triage burnout and roadmap control)
Proposal: Open-sourcing our internal Kubernetes deployment CLI under an Apache 2.0 license.
Each stakeholder gives their top 2 arguments in 3 sentences max, followed by a Moderator Synthesis with 3 pre-launch requirements.
```

---

**Pair with:** [Tree-of-Thoughts](../02-reasoning/tree-of-thoughts.md) · [Flipped Interaction](flipped-interaction.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
