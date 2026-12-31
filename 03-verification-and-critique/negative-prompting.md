# Negative Prompting & Boundary Guardrails

**Category:** `03-verification-and-critique` | **Source ID:** `4.3`

**When to use:** Stopping common AI habits—such as conversational fluff, placeholders, hedging, or over-engineering.

## Template

```text
[CORE_TASK_INSTRUCTIONS]

STRICT NEGATIVE CONSTRAINTS (Violating any rule invalidates the output):
- DO NOT include introductory greetings or closing summaries.
- DO NOT use placeholders like "[Insert X here]" or "// TODO".
- DO NOT explain basic concepts; assume an expert reader.
- DO NOT suggest [EXCLUDED_TOOLS_OR_APPROACHES].
- If required data is missing, state "INSUFFICIENT DATA: [WHAT_IS_MISSING]" instead of guessing.
```

## Examples

### 1. Production-Ready Zero-Dependency Python Script

```text
Write a complete Python script that parses a pipe-delimited transaction log and outputs category totals to a CSV file.
STRICT NEGATIVE CONSTRAINTS:
- DO NOT include introductory text or post-code explanations.
- DO NOT use third-party libraries (use standard library csv, sys, and collections only).
- DO NOT leave stub functions, pass statements, or TODO comments.
- DO NOT swallow exceptions silently; log malformed rows to stderr with line numbers.
```

### 2. Strict Fact-Only Contract Audit

```text
Extract all termination notice periods and auto-renewal penalties from the attached vendor agreement.
STRICT NEGATIVE CONSTRAINTS:
- DO NOT infer or extrapolate terms not explicitly written in the text.
- DO NOT use hedging language like "typically" or "it appears that."
- DO NOT summarize unrelated clauses (e.g., confidentiality or governing law).
- If a termination period is not stated, output "NOT SPECIFIED IN CONTRACT" verbatim.
```

### 3. Senior-Level Code Review (No Nitpicks)

```text
Review this pull request diff for security vulnerabilities, race conditions, and N+1 query bugs.
STRICT NEGATIVE CONSTRAINTS:
- DO NOT comment on variable naming, whitespace, formatting, or docstring style.
- DO NOT praise the code or include encouraging filler.
- DO NOT suggest rewriting the module in another framework or language.
- Output ONLY actionable defects with line numbers and exact exploit/failure scenarios.
```

### 4. Ultra-Concise Executive Briefing

```text
Brief me on the Q3 supply chain disruption in Southeast Asia based on these 4 articles.
STRICT NEGATIVE CONSTRAINTS:
- DO NOT exceed 150 words total.
- DO NOT use passive voice.
- DO NOT repeat background definitions of what semiconductors or shipping containers are.
- DO NOT include a conclusion paragraph.
```

### 5. Minimalist Dockerfile & Kubernetes Manifest

```text
Generate a multi-stage Dockerfile for a Go microservice.
STRICT NEGATIVE CONSTRAINTS:
- DO NOT run the container as root user.
- DO NOT use `latest` image tags; pin explicit versions.
- DO NOT include a shell or package manager in the final runtime stage (use distroless or scratch).
- DO NOT add explanatory prose outside code comments.
```

---

**Pair with:** [CO-STAR](../01-foundations/co-star.md) · [XML Context Grounding](../05-context-and-format/xml-context-grounding.md) · [Few-Shot](../01-foundations/few-shot.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
