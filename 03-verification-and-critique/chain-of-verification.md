# Chain-of-Verification (CoVe)

**Category:** `03-verification-and-critique` | **Source ID:** `4.2`

**When to use:** Research synthesis, technical comparisons, regulatory summaries, or any task where factual accuracy is critical.

## Template

```text
Answer the following question: [QUESTION]

Then execute this verification loop:
1. List every specific factual claim, date, version number, or statistic in your initial answer.
2. For each claim, generate a verification question to test whether it could be outdated, edge-case dependent, or inaccurate.
3. Answer each verification question independently.
4. Output a final, corrected answer that removes or qualifies any claim that failed verification.
```

## Examples

### 1. Programming Language Concurrency Comparison

```text
Answer the following question: Compare the memory management and concurrency models of Python 3.13+ (free-threaded mode) vs. Go.
Then execute this verification loop:
1. List every technical claim about GIL behavior, garbage collection, and scheduler mechanics in your answer.
2. Generate a verification check for each claim against stable language specifications and known caveats.
3. Answer each check independently.
4. Output a final, verified comparison table.
```

### 2. Healthcare / Financial Regulatory Compliance

```text
Answer the following question: What are the HIPAA technical safeguard requirements for encrypting electronic Protected Health Information (ePHI) at rest and in transit?
Then execute this verification loop:
1. List every regulatory claim (e.g., whether encryption is "required" vs. "addressable", specific NIST standards referenced).
2. Generate a verification question testing each claim against exact 45 CFR Part 164 text.
3. Answer each check independently.
4. Output a final, legally accurate compliance checklist.
```

### 3. Cloud Database Engine Feature Matrix

```text
Answer the following question: Compare Aurora PostgreSQL vs. AlloyDB vs. CockroachDB on multi-region active-active writes and RPO/RTO guarantees.
Then execute this verification loop:
1. List every claim regarding replication lag, conflict resolution, and failover SLA.
2. Generate a verification check for edge cases where active-active writes are restricted or require manual conflict handling.
3. Answer each check independently.
4. Output a final, verified architectural comparison.
```

### 4. Historical Timeline & Attribution Audit

```text
Answer the following question: Trace the key milestones and primary inventors behind the development of the Transformer neural network architecture and attention mechanisms (2014-2020).
Then execute this verification loop:
1. List every paper title, publication year, institution, and technical contribution claimed.
2. Verify each date and attribution against primary publication records.
3. Correct any conflated papers or inaccurate dates.
4. Output the final verified timeline.
```

### 5. Tax / Cross-Border Payroll Rule Check

```text
Answer the following question: What triggers permanent establishment or statutory payroll withholding when a US remote employee works temporarily from the UK or Canada?
Then execute this verification loop:
1. List every day-count threshold, treaty exception, and tax rule mentioned.
2. Generate verification questions testing exceptions (e.g., economic employer rules, short-term business visitor agreements).
3. Answer each check independently, flagging where local counsel is mandatory.
4. Output a final, nuanced summary.
```

---

**Pair with:** [Step-Back Prompting](../02-reasoning/step-back.md) · [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
