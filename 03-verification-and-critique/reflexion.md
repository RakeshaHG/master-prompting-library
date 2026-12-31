# Reflexion (Draft -> Critique -> Refine)

**Category:** `03-verification-and-critique` | **Source ID:** `4.1`

**When to use:** High-stakes writing, persuasive emails, code refactoring, or prompts where first-draft quality isn't good enough.

## Template

```text
Complete the following task in three explicit phases inside your response:

Phase 1 — Initial Draft:
Write a complete draft for [TASK_DESCRIPTION].

Phase 2 — Ruthless Critique:
Evaluate your Phase 1 draft against these criteria: [CRITERIA_LIST]. List specific weaknesses, logical gaps, or bloated phrasing.

Phase 3 — Final Polished Version:
Rewrite the draft from scratch, resolving every flaw identified in Phase 2.
```

## Examples

### 1. Executive Cold Outreach Email

```text
Complete the following task in three explicit phases:
Phase 1 — Initial Draft: Write a cold outreach email to a VP of Engineering pitching an automated legacy-code documentation tool.
Phase 2 — Ruthless Critique: Evaluate your Phase 1 draft against these criteria: (1) Is it under 90 words? (2) Does sentence 1 hook them with a specific pain point rather than a generic compliment? (3) Is the call-to-action low-friction? List every flaw.
Phase 3 — Final Polished Version: Rewrite the email resolving every flaw identified in Phase 2.
```

### 2. High-Performance SQL Query Optimization

```text
Complete the following task in three explicit phases:
Phase 1 — Initial Draft: Write a PostgreSQL query to calculate 7-day rolling active user retention by cohort.
Phase 2 — Ruthless Critique: Audit your Phase 1 query for edge cases: Does it double-count users with multiple events per day? How does it handle users with zero activity in a window? Could a window function replace a costly self-join?
Phase 3 — Final Polished Version: Output the optimized, edge-case-proof SQL query.
```

### 3. Sensitive Customer Apology Letter

```text
Complete the following task in three explicit phases:
Phase 1 — Initial Draft: Write an apology email to enterprise customers affected by a 2-hour billing duplicate-charge bug.
Phase 2 — Ruthless Critique: Critique your Phase 1 draft for corporate defensiveness ("we regret any inconvenience"), unclear refund timelines, or missing accountability.
Phase 3 — Final Polished Version: Rewrite the letter with direct ownership, exact refund mechanics, and zero fluff.
```

### 4. System Design Interview / Architecture Defense

```text
Complete the following task in three explicit phases:
Phase 1 — Initial Draft: Propose an architecture for a real-time ride-sharing driver location tracker handling 500k updates/sec.
Phase 2 — Ruthless Critique: Attack your Phase 1 architecture as a skeptical Principal Engineer: Where are the single points of failure, hot partitions, and network bottlenecks?
Phase 3 — Final Polished Version: Present the hardened architecture addressing every bottleneck uncovered in Phase 2.
```

### 5. Board Deck Executive Narrative

```text
Complete the following task in three explicit phases:
Phase 1 — Initial Draft: Draft a 200-word Q4 board update explaining why revenue grew 18% while gross margin dipped 2%.
Phase 2 — Ruthless Critique: Evaluate whether the draft sounds evasive about the margin dip, lacks concrete recovery metrics, or buries the headline.
Phase 3 — Final Polished Version: Rewrite the update so it projects command, transparency, and a clear path back to target margins.
```

---

**Pair with:** [Rubric Self-Scoring](rubric-self-scoring.md) · [Style & Voice Cloning](../05-context-and-format/style-and-voice-cloning.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
