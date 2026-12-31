# Rubric-Based Self-Scoring & Iterative Gate

**Category:** `03-verification-and-critique` | **Source ID:** `4.4`

**When to use:** Unlike freeform [Reflexion](reflexion.md), this forces the model to grade its own output against a weighted numeric rubric (e.g., 1-5 scale) and loop until every criterion scores at least a 4 or 5.

## Template

```text
Create [DELIVERABLE] for [AUDIENCE_OR_GOAL].

Grade your draft against this 5-point rubric before finalizing:
- Criterion 1 ([NAME]): [DEFINITION_OF_5_OUT_OF_5]
- Criterion 2 ([NAME]): [DEFINITION_OF_5_OUT_OF_5]
- Criterion 3 ([NAME]): [DEFINITION_OF_5_OUT_OF_5]
- Criterion 4 ([NAME]): [DEFINITION_OF_5_OUT_OF_5]

Process:
1. Write Draft 1.
2. Score Draft 1 (1-5) on each criterion with a 1-sentence justification.
3. If ANY score is below 5, rewrite the deliverable to fix the gap and re-score until all criteria hit 5/5.
4. Present the final 5/5 version clearly at the end.
```

## Examples

### 1. High-Stakes Product Requirements Document (PRD)

```text
Create a 1-page PRD for an automated invoice dispute workflow.
Grade your draft against this 5-point rubric before finalizing:
- Criterion 1 (Problem Clarity): Quantifies user pain without prescribing UI prematurely.
- Criterion 2 (Scope Discipline): Explicitly lists Out-of-Scope items to prevent scope creep.
- Criterion 3 (Measurable Success): Defines concrete telemetry KPIs with target deltas.
- Criterion 4 (Edge-Case Coverage): Addresses partial payments, duplicate disputes, and timeout states.
Iterate until all 4 criteria score 5/5.
```

### 2. Job Description That Attracts Top Senior Engineers

```text
Create a job posting for a Staff Distributed Systems Engineer.
Grade your draft against this 5-point rubric before finalizing:
- Criterion 1 (Technical Specificity): Names real architectural challenges rather than buzzword soup.
- Criterion 2 (First-90-Day Clarity): Explains what the hire will actually ship in Quarter 1.
- Criterion 3 (Zero Cliché Filter): Contains zero phrases like "rockstar," "ninja," or "fast-paced environment."
- Criterion 4 (Transparency): Includes clear compensation band, remote/hybrid policy, and interview stages.
Iterate until all 4 criteria score 5/5.
```

### 3. Technical Documentation / Quickstart Guide

```text
Create a developer Quickstart README for our REST API authentication flow.
Grade your draft against this 5-point rubric before finalizing:
- Criterion 1 (Time-to-First-Call): A developer can copy-paste a working curl command in under 60 seconds.
- Criterion 2 (Error Handling): Documents the top 3 HTTP 4xx error codes and exact fixes.
- Criterion 3 (Security Hygiene): Explicitly warns against exposing API secrets in client-side code.
- Criterion 4 (Scannability): Uses clean headers, code blocks, and zero walls of text.
Iterate until all 4 criteria score 5/5.
```

### 4. Persuasive Investor Pitch Memo

```text
Create a 300-word seed-round investor memo for an AI compliance auditing startup.
Grade your draft against this 5-point rubric before finalizing:
- Criterion 1 (Hook): Sentence 1 states an urgent, expensive regulatory pain point.
- Criterion 2 (Traction Proof): Cites concrete pilot metrics or customer commitments.
- Criterion 3 (Defensibility): Explains why incumbents or raw LLM wrappers cannot easily copy it.
- Criterion 4 (Brevity): Strictly under 300 words with active verbs.
Iterate until all 4 criteria score 5/5.
```

### 5. Behavioral Interview STAR Answer Preparation

```text
Draft a STAR-format interview story describing a time I resolved a major production outage under pressure.
Grade your draft against this 5-point rubric before finalizing:
- Criterion 1 (Ownership): Uses "I" rather than hiding behind "we" for key technical decisions.
- Criterion 2 (Diagnostic Rigor): Explains the hypothesis-testing steps, not just the lucky fix.
- Criterion 3 (Quantified Impact): States exact MTTR reduction and customer impact prevented.
- Criterion 4 (Systemic Follow-Through): Ends with the automated guardrail built so it never recurred.
Iterate until all 4 criteria score 5/5.
```

---

**Pair with:** [Reflexion](reflexion.md) · [Prompt Chaining](../02-reasoning/prompt-chaining.md) · [CO-STAR](../01-foundations/co-star.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
