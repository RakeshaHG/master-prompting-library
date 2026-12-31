# 1-Page Prompting Cheat Sheet (21 Frameworks & Micro-Templates)

Copy any micro-template below and replace the `[BRACKETED_VARIABLES]`. Click any title to open its full guide and 5 worked examples.

### 01. [CO-STAR Blueprint](../01-foundations/co-star.md) *(Complex tasks from scratch)*
```text
Act as [ROLE]. Context: [SITUATION]. Task: [ACTION + INPUT]. Rules: [CONSTRAINTS]. Format: [STRUCTURE]. Tone: [STYLE].
```

### 02. [Zero-Shot + Guardrails](../01-foundations/zero-shot-guardrails.md) *(Direct tasks with strict boundaries)*
```text
[ACTION] this [INPUT] for [AUDIENCE]. Include: [MUST_HAVES]. Exclude: [BANNED]. Max [N] words as [FORMAT].
```

### 03. [Few-Shot / In-Context](../01-foundations/few-shot.md) *(Exact format, tone, or mapping pattern)*
```text
Follow this pattern: Ex1: [IN_1] -> [OUT_1] | Ex2: [IN_2] -> [OUT_2]. Now convert: [ACTUAL_INPUT] ->
```

### 04. [Chain-of-Thought / CoT](../02-reasoning/chain-of-thought.md) *(Math, logic, debugging, audits)*
```text
Solve [PROBLEM]. Step-by-step: 1) List variables/rules, 2) Check edge cases, 3) Show reasoning, 4) State final answer.
```

### 05. [Tree-of-Thoughts / ToT](../02-reasoning/tree-of-thoughts.md) *(Architecture & strategic trade-offs)*
```text
Goal: [PROBLEM]. Limits: [CONSTRAINTS]. Compare 3 paths (Safe, Balanced, Bold): mechanism, pros, risks, score 1-10, best pick.
```

### 06. [Step-Back Prompting](../02-reasoning/step-back.md) *(Principles before specific cases)*
```text
First, list the [N] core principles governing [BROAD_TOPIC]. Then apply those principles systematically to: [SPECIFIC_CASE].
```

### 07. [Prompt Chaining](../02-reasoning/prompt-chaining.md) *(Large multi-stage builds & apps)*
```text
Stage 1: Output only a numbered outline for [DELIVERABLE] covering [SCOPE]. Wait for my approval before expanding sections.
```

### 08. [Self-Consistency Voting](../02-reasoning/self-consistency-voting.md) *(High-stakes math & root-cause)*
```text
Solve [PROBLEM] via 3 independent methods. Compare all 3 results, resolve any discrepancy, and output the consensus answer.
```

### 09. [Reflexion / Self-Critique](../03-verification-and-critique/reflexion.md) *(High-stakes writing & refactoring)*
```text
Phase 1: Draft [DELIVERABLE]. Phase 2: Critique Phase 1 against [CRITERIA]. Phase 3: Rewrite fixing every flaw identified.
```

### 10. [Chain-of-Verification / CoVe](../03-verification-and-critique/chain-of-verification.md) *(Fact-heavy research & compliance)*
```text
Answer [QUESTION]. List every factual claim, verify each independently for accuracy/edge cases, then output final answer.
```

### 11. [Negative Guardrails](../03-verification-and-critique/negative-prompting.md) *(Eliminating fluff & placeholders)*
```text
[TASK]. STRICT RULES: NO intro/outro text, NO placeholders or TODOs, NO basic explanations. If missing, state "INSUFFICIENT DATA".
```

### 12. [Rubric Self-Scoring Gate](../03-verification-and-critique/rubric-self-scoring.md) *(Quality-gated deliverables)*
```text
Grade your draft of [TASK] (1-5) on [CRITERIA_1, 2, 3]. If any score is <5, revise and re-grade until every criterion hits 5/5.
```

### 13. [Flipped Interaction](../04-interactive-and-perspective/flipped-interaction.md) *(Fuzzy or incomplete requirements)*
```text
I want to build [GOAL]. Act as [EXPERT] and ask me [N] high-impact questions (with default options) before generating anything.
```

### 14. [Multi-Persona Debate](../04-interactive-and-perspective/multi-persona-debate.md) *(Stress-testing ideas & designs)*
```text
Debate [PROPOSAL] from 3 views: [ROLE_1], [ROLE_2], [ROLE_3] (2 points each, 3 sentences max). End with a 3-point compromise.
```

### 15. [Tiered Calibration / Feynman](../04-interactive-and-perspective/tiered-calibration.md) *(Multi-level learning & teaching)*
```text
Explain [TOPIC] in 3 tiers: 1) Age-10 analogy (3 sentences), 2) Practitioner workflow + pitfall, 3) Deep expert mechanics.
```

### 16. [Socratic Tutor](../04-interactive-and-perspective/socratic-tutor.md) *(Guided learning & interview prep)*
```text
Teach me [TOPIC] via Socratic questioning. Ask one diagnostic question at a time, wait for my reply, and give hints—no spoilers.
```

### 17. [XML Context Grounding](../05-context-and-format/xml-context-grounding.md) *(Long docs, codebases, and logs)*
```text
Follow <instructions>[TASK]</instructions> using ONLY <context>[PASTE_DATA]</context>. If absent, reply "Not found."
```

### 18. [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md) *(Messy text to clean JSON/CSV)*
```text
Extract entities from [TEXT] into valid JSON matching: {"[KEY]": "type"}. Use null if missing; dates as YYYY-MM-DD.
```

### 19. [Meta-Prompting](../05-context-and-format/meta-prompting.md) *(Generating custom prompt templates)*
```text
Act as a Prompt Engineer. Build a reusable template for [TASK] with [INPUTS] -> [OUTPUT], using XML tags and [PLACEHOLDERS].
```

### 20. [Skeleton-of-Thought](../05-context-and-format/skeleton-of-thought.md) *(Single-turn long-form docs without drift)*
```text
Write [DOC_TYPE] on [TOPIC]. Part 1: Output a concise 5-7 section skeleton (thesis + 3 short bullets each). Part 2: Expand every section with even depth.
```

### 21. [Style & Voice Cloning](../05-context-and-format/style-and-voice-cloning.md) *(Matching an exact writing voice)*
```text
Analyze tone, rhythm, and vocabulary in [SAMPLES]. Extract a 5-rule style guide, then write [NEW_TOPIC] in that exact voice.
```

## Power Stacking Formulas

* **Zero-Hallucination Audit:** #17 [XML Grounding](../05-context-and-format/xml-context-grounding.md) + #04 [CoT](../02-reasoning/chain-of-thought.md) + #11 [Negative Rules](../03-verification-and-critique/negative-prompting.md)
* **Strategic Decision Engine:** #13 [Flipped](../04-interactive-and-perspective/flipped-interaction.md) -> #05 [ToT](../02-reasoning/tree-of-thoughts.md) + #14 [Multi-Persona Debate](../04-interactive-and-perspective/multi-persona-debate.md)
* **Production Asset Builder:** #07 [Chaining](../02-reasoning/prompt-chaining.md) + #01 [CO-STAR](../01-foundations/co-star.md) + #09 [Reflexion](../03-verification-and-critique/reflexion.md) / #12 [Rubric Gate](../03-verification-and-critique/rubric-self-scoring.md)
* **Verified Research Brief:** #06 [Step-Back](../02-reasoning/step-back.md) + #10 [CoVe](../03-verification-and-critique/chain-of-verification.md) + #18 [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md)
* **Bulletproof Logic & Math Solver:** #04 [CoT](../02-reasoning/chain-of-thought.md) + #08 [Self-Consistency](../02-reasoning/self-consistency-voting.md) + #11 [Negative Rules](../03-verification-and-critique/negative-prompting.md)
* **Authentic Voice Long-Form Writer:** #21 [Style Cloning](../05-context-and-format/style-and-voice-cloning.md) + #20 [Skeleton-of-Thought](../05-context-and-format/skeleton-of-thought.md) + #09 [Reflexion](../03-verification-and-critique/reflexion.md)
