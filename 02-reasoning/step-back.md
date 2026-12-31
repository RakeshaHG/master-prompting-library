# Step-Back Prompting

**Category:** `02-reasoning` | **Source ID:** `3.5`

**When to use:** When a specific question is bogged down in messy details and benefits from establishing high-level principles or rules first.

## Template

```text
Before answering my specific question, take a step back and identify the [NUMBER] foundational principles, laws, or best practices that govern [BROADER_TOPIC].

Once you have laid out those core principles, apply them systematically to answer my specific scenario:
[SPECIFIC_QUESTION_OR_SCENARIO]
```

## Examples

### 1. Comedy Script Pacing & Dialogue Critique

```text
Before answering my specific question, take a step back and identify the 4 foundational principles of effective comedy script pacing, setup-payoff rhythm, and callback humor.
Once you have laid out those core principles, apply them systematically to critique and tighten this 2-minute dialogue draft:
[Paste script draft]
```

### 2. Distributed System Caching Consistency

```text
Before answering my specific question, take a step back and identify the 4 foundational principles of cache invalidation, read-your-writes consistency, and thundering-herd prevention in distributed systems.
Once you have laid out those core principles, apply them systematically to review our proposed caching design:
[Paste caching architecture]
```

### 3. High-Converting Landing Page Copywriting

```text
Before answering my specific question, take a step back and identify the 5 foundational principles of above-the-fold value proposition clarity, cognitive load reduction, and social proof placement.
Once you have laid out those core principles, apply them systematically to rewrite our current hero section:
[Paste hero copy]
```

### 4. Difficult Performance Review Conversation

```text
Before answering my specific question, take a step back and identify the 4 foundational principles of non-defensive feedback delivery (such as SBI: Situation-Behavior-Impact) and psychological safety.
Once you have laid out those core principles, apply them systematically to script talking points for this employee scenario:
[Paste situation details]
```

### 5. API Versioning & Backward Compatibility

```text
Before answering my specific question, take a step back and identify the 4 foundational principles of non-breaking API evolution and consumer contract stability.
Once you have laid out those core principles, apply them systematically to advise how we should deprecate and replace these 3 REST endpoints:
[Paste endpoint definitions]
```

---

**Pair with:** [CO-STAR](../01-foundations/co-star.md) · [Chain-of-Verification](../03-verification-and-critique/chain-of-verification.md) · [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
