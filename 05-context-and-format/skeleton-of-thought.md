# Skeleton-of-Thought (Outline-First Parallel Expansion)

**Category:** `05-context-and-format` | **Source ID:** `6.4`

**When to use:** Generating long, comprehensive documents (whitepapers, SOPs, study guides) in a single turn without losing coherence, repeating sections, or running out of depth halfway through.

## Template

```text
Write a comprehensive [DOCUMENT_TYPE] on [TOPIC] for [AUDIENCE] using a strict two-stage Skeleton-of-Thought structure inside your response:

Part 1 — The Skeleton:
First, output a concise numbered skeleton of 5-7 core sections, listing the single core thesis and 3 key sub-points for each section (max 15 words per bullet).

Part 2 — Full Expansion:
Immediately expand each skeleton point into a thorough, non-overlapping section, maintaining consistent depth from Section 1 through the final section.
```

## Examples

### 1. Comprehensive Cloud FinOps Playbook

```text
Write a comprehensive Cloud FinOps & Cost Governance Playbook for mid-sized engineering organizations using a two-stage Skeleton-of-Thought structure:
Part 1 — The Skeleton: 6 core sections covering tagging hygiene, compute rightsizing, commitment discounts, storage lifecycle policies, anomaly alerting, and unit-cost KPIs.
Part 2 — Full Expansion: Expand every section with concrete policies, owner roles, and quick-win checklists.
```

### 2. Complete New-Hire Engineering Security Training Guide

```text
Write a comprehensive Secure Coding & AppSec Onboarding Guide for backend developers using a two-stage Skeleton-of-Thought structure:
Part 1 — The Skeleton: 6 sections covering injection prevention, broken access control (IDOR), secrets management, dependency supply-chain hygiene, SSRF, and secure logging.
Part 2 — Full Expansion: Expand each section with a vulnerable anti-pattern example and the hardened remediation rule.
```

### 3. Due Diligence Checklist for Acquiring a SaaS Business

```text
Write a comprehensive Technical Due Diligence Checklist for private equity investors evaluating a B2B SaaS target using a two-stage Skeleton-of-Thought structure:
Part 1 — The Skeleton: 6 sections covering architecture scalability, code quality/tech debt, security & compliance posture, data privacy/IP ownership, SRE/incident history, and key-person risk.
Part 2 — Full Expansion: Expand each section with specific artifacts to request and red-flag indicators.
```

### 4. End-to-End Customer Churn Reduction Strategy

```text
Write a comprehensive Customer Retention & Churn Prevention Playbook for a subscription software team using a two-stage Skeleton-of-Thought structure:
Part 1 — The Skeleton: 5 sections covering early-warning health signals, onboarding activation, executive business reviews, renewal negotiation triggers, and win-back campaigns.
Part 2 — Full Expansion: Expand each section with concrete triggers, playbooks, and metrics.
```

### 5. Deep-Dive Study Guide on Distributed Databases

```text
Write a comprehensive Exam Study Guide on Distributed Database Internals using a two-stage Skeleton-of-Thought structure:
Part 1 — The Skeleton: 6 sections covering partitioning/sharding, replication models, consistency levels (linearizability vs. eventual), distributed transactions (2PC/Saga), consensus (Raft), and storage engines (LSM-Tree vs. B-Tree).
Part 2 — Full Expansion: Expand each section with clear definitions, trade-offs, and classic exam pitfalls.
```

---

**Pair with:** [Prompt Chaining](../02-reasoning/prompt-chaining.md) · [Style & Voice Cloning](style-and-voice-cloning.md) · [Reflexion](../03-verification-and-critique/reflexion.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
