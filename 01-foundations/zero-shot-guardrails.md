# Zero-Shot with Explicit Guardrails

**Category:** `01-foundations` | **Source ID:** `3.1`

**When to use:** Straightforward tasks (summarizing, translating, drafting, categorizing) that do not require examples—only strict boundaries.

## Template

```text
[ACTION_VERB] the following [INPUT_TYPE] for [TARGET_AUDIENCE].

Requirements:
- Include: [MUST_HAVE_ELEMENTS]
- Exclude: [BANNED_ELEMENTS_OR_TOPICS]
- Length: [WORD_OR_BULLET_LIMIT]
- Format: [EXACT_STRUCTURE]

Input:
"""
[PASTE_CONTENT]
"""
```

## Examples

### 1. Executive Incident Summary

```text
Summarize the following engineering incident post-mortem for non-technical C-suite executives.
Requirements:
- Include: Business impact, total downtime duration, customer communication status, and permanent fix date.
- Exclude: Server hostnames, stack traces, SQL queries, and internal team blame.
- Length: Maximum 4 bullet points, under 120 words total.
- Format: Bold lead-in phrase per bullet.
Input:
"""
[Paste incident report]
"""
```

### 2. Customer Support Escalation Triage

```text
Categorize and summarize the following customer support ticket for the Tier-3 Billing Engineering team.
Requirements:
- Include: Account ID, exact error code, reproduction steps, and dollar amount impacted.
- Exclude: Customer emotional venting, greetings, and agent pleasantries.
- Length: Under 80 words.
- Format: Key-value pairs (Field: Value).
Input:
"""
[Paste support thread]
"""
```

### 3. Legal Policy Translation to Plain English

```text
Translate the following SaaS Terms of Service data-privacy clause for everyday small business owners.
Requirements:
- Include: What data is collected, whether it is sold to third parties, and how users can delete it.
- Exclude: Latin legal terms, section cross-references, and hedging disclaimers.
- Length: 3 short paragraphs, Grade 7 reading level.
- Format: Question-and-answer subheadings.
Input:
"""
[Paste legal clause]
"""
```

### 4. Academic Paper Abstract Distillation

```text
Extract the core findings from the following clinical research abstract for busy primary care physicians.
Requirements:
- Include: Sample size, primary intervention, statistically significant outcomes (with p-values), and key limitation.
- Exclude: Historical background, funding disclosures, and future research speculation.
- Length: Exactly 5 bullet points.
- Format: Concise clinical bullets starting with an action or metric.
Input:
"""
[Paste research abstract]
"""
```

### 5. Product Release Notes Generator

```text
Rewrite the following raw Git commit messages into customer-facing release notes for mobile app users.
Requirements:
- Include: User-facing benefit of each change and any required user action (e.g., app restart).
- Exclude: Internal refactoring, dependency bumps, branch names, and developer handles.
- Length: 1 sentence per item, max 6 items.
- Format: Grouped under "New Features" and "Bug Fixes".
Input:
"""
[Paste git log]
"""
```

---

**Pair with:** [XML Context Grounding](../05-context-and-format/xml-context-grounding.md) · [Negative Guardrails](../03-verification-and-critique/negative-prompting.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
