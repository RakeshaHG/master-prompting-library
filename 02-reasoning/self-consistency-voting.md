# Self-Consistency (Multi-Path Voting)

**Category:** `02-reasoning` | **Source ID:** `3.7`

**When to use:** High-stakes calculations, root-cause diagnosis, or ambiguous classification tasks where a single reasoning path might fall into a local trap. You force the model to solve the problem via 3 independent methods and reconcile the results.

## Template

```text
Solve the following [PROBLEM_TYPE] using 3 completely independent reasoning paths or analytical methods:

- Method 1: [APPROACH_1] (e.g., first-principles mathematical derivation)
- Method 2: [APPROACH_2] (e.g., concrete numerical simulation or edge-case walkthrough)
- Method 3: [APPROACH_3] (e.g., working backward from the constraints)

Compare the answers produced by all 3 methods. If they disagree, diagnose where the discrepancy occurred, resolve it, and output the consensus final answer.

Problem:
[DESCRIBE_PROBLEM]
```

## Examples

### 1. Unit Economics & SaaS Churn Modeling

```text
Solve the following SaaS cohort revenue projection using 3 independent methods:
- Method 1: Closed-form geometric decay formula
- Method 2: Month-by-month spreadsheet table simulation for Months 1-12
- Method 3: Steady-state LTV-to-CAC ratio approximation check
Compare all 3 outputs, reconcile any rounding or compounding discrepancies, and state the final 12-month ARR.
Problem:
[Paste starting MRR, monthly churn %, expansion %, and new logo additions]
```

### 2. Complex Regex / Parser Edge-Case Verification

```text
Verify whether the proposed regular expression accurately validates ISO-8601 timestamps with optional milliseconds and timezone offsets using 3 independent checks:
- Method 1: Token-by-token formal grammar breakdown
- Method 2: Adversarial test suite (10 valid strings + 10 malformed boundary strings)
- Method 3: Rewriting the logic as an explicit state-machine parser to compare behavior
Output the consensus verdict and fixed regex.
Problem:
[Paste regex pattern]
```

### 3. Database Deadlock Root-Cause Triangulation

```text
Diagnose the root cause of this production PostgreSQL deadlock log using 3 independent angles:
- Angle 1: Lock acquisition graph (Transaction A vs. Transaction B resource order)
- Angle 2: Foreign-key cascade and index-gap locking behavior
- Angle 3: Application retry & transaction isolation level interactions
Reconcile the findings into the single definitive root cause and fix.
Problem:
[Paste deadlock trace and table DDL]
```

### 4. M&A Valuation / Deal Sensitivity Sanity Check

```text
Estimate the fair acquisition valuation range for this software company using 3 independent valuation methods:
- Method 1: Forward ARR multiple based on growth rate and net dollar retention
- Method 2: Discounted Cash Flow (DCF) using 5-year free cash flow projections
- Method 3: Comparable precedent transactions in the vertical SaaS sector
Compare the 3 valuation ranges, explain why they diverge, and recommend a final bid range.
Problem:
[Paste financial summary]
```

### 5. Clinical / Diagnostic Differential Triangulation

```text
Analyze the following anonymized case study using 3 independent diagnostic frameworks:
- Framework 1: Anatomical / organ-system localization
- Framework 2: Time-course & acuity classification (hyperacute vs. subacute vs. chronic)
- Framework 3: Epidemiological base-rate & red-flag exclusion check
Synthesize the 3 paths into a ranked differential diagnosis and recommended next diagnostic tests.
Problem:
[Paste case presentation]

================================================================================
4. QUALITY, VERIFICATION & SELF-CORRECTION TECHNIQUES
```

---

**Pair with:** [Chain-of-Thought](chain-of-thought.md) · [Negative Guardrails](../03-verification-and-critique/negative-prompting.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
