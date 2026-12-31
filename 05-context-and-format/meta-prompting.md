# Meta-Prompting (The Prompt Generator)

**Category:** `05-context-and-format` | **Source ID:** `6.3`

**When to use:** When you want the AI itself to engineer a specialized, reusable prompt template for a recurring workflow.

## Template

```text
Act as a Principal Prompt Engineer. I need a reusable, production-grade prompt template for the following recurring task:

Task Purpose: [WHAT_THE_PROMPT_WILL_DO]
Typical Inputs I Will Provide: [INPUTS]
Desired Output Format: [OUTPUT]
Common Failure Modes to Prevent: [WHAT_USUALLY_GOES_WRONG]

Build a complete prompt template using clear section headers, XML delimiters for input data, explicit step-by-step reasoning rules, and [BRACKETED_PLACEHOLDERS] so I can reuse it repeatedly.
```

## Examples

### 1. Legacy Code Analysis & Refactoring Prompt Generator

```text
Act as a Principal Prompt Engineer. I need a reusable prompt template for reviewing legacy code modules before refactoring.
Task Purpose: Analyze business logic, identify hidden side effects, and map input/output data dependencies.
Typical Inputs I Will Provide: 200-500 lines of legacy procedural code and a brief description of the business domain.
Desired Output Format: Executive summary, data lineage table, and a ranked list of refactoring risks.
Common Failure Modes to Prevent: Hallucinating modern syntax features or skipping error-handling branches.
Build the complete reusable prompt template.
```

### 2. Weekly Executive Status Report Synthesizer

```text
Act as a Principal Prompt Engineer. I need a reusable prompt template that turns messy team Slack updates and Jira exports into a weekly VP status report.
Task Purpose: Highlight shipped milestones, surface schedule blockers early, and flag decisions needed from leadership.
Typical Inputs I Will Provide: Raw bullet dumps from 5 engineering leads.
Desired Output Format: A 1-page scannable memo with Red/Yellow/Green status badges.
Common Failure Modes to Prevent: Burying critical blockers in celebratory fluff or exceeding 350 words.
Build the complete reusable prompt template.
```

### 3. Technical Interview Question & Rubric Generator

```text
Act as a Principal Prompt Engineer. I need a reusable prompt template for creating calibrated system design interview prompts and grading rubrics.
Task Purpose: Generate realistic architectural scenarios tailored to a specific seniority level and tech domain.
Typical Inputs I Will Provide: Target role level (e.g., Senior Backend), core domain (e.g., payments), and interview duration (45 mins).
Desired Output Format: Candidate prompt, interviewer follow-up probes, and a 4-level scoring rubric (Strong No to Strong Hire).
Common Failure Modes to Prevent: Trivia questions instead of trade-off discussions, or vague grading criteria.
Build the complete reusable prompt template.
```

### 4. Automated Test-Case & Edge-Case Generator

```text
Act as a Principal Prompt Engineer. I need a reusable prompt template that generates comprehensive unit and integration test matrices from feature specs.
Task Purpose: Uncover boundary conditions, null/empty states, concurrency races, and permission bypasses.
Typical Inputs I Will Provide: A user story with acceptance criteria and API payload schema.
Desired Output Format: Markdown table with Test ID, Category (Happy/Edge/Security), Input Payload, and Expected Status/State.
Common Failure Modes to Prevent: Only testing happy-path inputs and ignoring negative authorization cases.
Build the complete reusable prompt template.
```

### 5. Competitive Win/Loss Call Analyzer

```text
Act as a Principal Prompt Engineer. I need a reusable prompt template for analyzing sales call transcripts to extract competitive intelligence.
Task Purpose: Identify why prospects chose a competitor, exact pricing objections, and missing product capabilities.
Typical Inputs I Will Provide: A 30-minute sales discovery or closed-lost call transcript.
Desired Output Format: Structured intelligence card with verbatim prospect quotes and product-team tags.
Common Failure Modes to Prevent: Summarizing pleasantries instead of pinpointing the exact moment buyer momentum stalled.
Build the complete reusable prompt template.
```

---

**Pair with:** [CO-STAR](../01-foundations/co-star.md) · [XML Context Grounding](xml-context-grounding.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
