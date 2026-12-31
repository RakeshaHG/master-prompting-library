# Chain-of-Thought (CoT)

**Category:** `02-reasoning` | **Source ID:** `3.3`

**When to use:** Math, logic puzzles, debugging, root-cause analysis, financial calculations, or policy evaluation where jumping straight to an answer causes errors.

## Template

```text
Solve the following [PROBLEM_TYPE].

Before giving your final answer, work through the problem step-by-step:
1. List all known variables, rules, and constraints from the prompt.
2. Identify edge cases or missing dependencies.
3. Show your intermediate reasoning or calculations explicitly.
4. State the final conclusion clearly at the end.

Problem:
[DESCRIBE_PROBLEM_OR_PASTE_CODE]
```

## Examples

### 1. Multi-Timezone Scheduling Conflict

```text
Solve the following global meeting scheduling problem.
Before giving your final answer, work through the problem step-by-step:
1. List all participants, their time zones, and their strict availability windows.
2. Convert every window into UTC to compare overlaps accurately.
3. Apply buffer rules (15-minute gap required before/after existing calls).
4. State the final recommended 45-minute meeting slot in every participant's local time.
Problem:
[Paste schedules for New York, London, and Bengaluru participants]
```

### 2. Legacy Code Bug & Race Condition Diagnosis

```text
Diagnose the concurrency bug in the following code snippet.
Before giving your final answer, work through the problem step-by-step:
1. List all shared state variables, locks, and asynchronous threads/goroutines.
2. Trace two simultaneous requests executing line-by-line in worst-case interleaving order.
3. Identify the exact line where state corruption or deadlock occurs.
4. Provide the corrected code with minimal locking overhead.
Problem:
[Paste code snippet]
```

### 3. Cloud Infrastructure Cost & Sizing Calculation

```text
Calculate the monthly AWS/GCP infrastructure cost for this workload.
Before giving your final answer, work through the problem step-by-step:
1. List daily active users, requests per user, average payload size, and retention period.
2. Calculate peak requests per second (RPS) assuming a 3x traffic spike during business hours.
3. Compute monthly storage growth, network egress GB, and required compute instance count.
4. Present an itemized monthly cost estimate and highlight the single largest cost driver.
Problem:
[Paste architecture traffic assumptions]
```

### 4. Insurance / Warranty Claim Eligibility Evaluation

```text
Evaluate whether the following claim is covered under the policy rules below.
Before giving your final answer, work through the problem step-by-step:
1. List every factual detail of the claimant's incident (dates, cause, prior repairs).
2. Match each fact against Policy Clauses A through F, checking waiting periods and exclusions.
3. Check whether any exception overrides an exclusion.
4. State "APPROVED", "DENIED", or "PARTIAL" with exact clause citations.
Problem:
[Paste policy rules and claim summary]
```

### 5. Database Query Execution Plan Bottleneck

```text
Analyze why the following SQL query is timing out on a 50-million-row table.
Before giving your final answer, work through the problem step-by-step:
1. List all tables joined, join types, filter predicates, and existing indexes.
2. Trace the likely join order and identify where full table scans or temp-disk sorts occur.
3. Check for non-sargable expressions (e.g., functions wrapping indexed columns).
4. Provide the rewritten query and exact composite index DDL needed.
Problem:
[Paste SQL query and table schema]
```

---

**Pair with:** [Self-Consistency Voting](self-consistency-voting.md) · [XML Context Grounding](../05-context-and-format/xml-context-grounding.md) · [Negative Guardrails](../03-verification-and-critique/negative-prompting.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
