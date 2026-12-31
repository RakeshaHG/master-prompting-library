# Quick-Reference Selection Matrix

Pick the right framework combination based on the task in front of you:

## Decision Flowchart

```mermaid
flowchart LR
    START(["What do you need?"]) --> Q1{"Fuzzy or unclear goal?"}
    Q1 -->|Yes| F1["Flipped Interaction + Prompt Chaining"]
    Q1 -->|No| Q2{"Large docs, logs, or code?"}
    Q2 -->|Yes| F2["XML Grounding + Zero-Shot / CoT"]
    Q2 -->|No| Q3{"Math, bugs, or trade-offs?"}
    Q3 -->|"Math / Bugs"| F3["Chain-of-Thought + Self-Consistency"]
    Q3 -->|"Trade-offs"| F4["Tree-of-Thoughts + Multi-Persona Debate"]
    Q3 -->|No| Q4{"Strict JSON, table, or voice?"}
    Q4 -->|"JSON / Schema"| F5["Schema-First + Few-Shot"]
    Q4 -->|"Exact voice"| F6["Style Cloning + Few-Shot"]
    Q4 -->|No| Q5{"High-stakes deliverable?"}
    Q5 -->|"Single doc"| F7["CO-STAR + Reflexion / Rubric Gate"]
    Q5 -->|"Multi-part"| F8["Skeleton-of-Thought + Prompt Chaining"]
    Q5 -->|"Learning"| F9["Socratic Tutor + Tiered Calibration"]

    click F1 "https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/flipped-interaction.md" _self
    click F2 "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/xml-context-grounding.md" _self
    click F3 "https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/chain-of-thought.md" _self
    click F4 "https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/tree-of-thoughts.md" _self
    click F5 "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/schema-first-extraction.md" _self
    click F6 "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/style-and-voice-cloning.md" _self
    click F7 "https://github.com/RakeshaHG/master-prompting-library/blob/main/01-foundations/co-star.md" _self
    click F8 "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/skeleton-of-thought.md" _self
    click F9 "https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/socratic-tutor.md" _self
```

## Pairing Table

| Task / Situation | Recommended Combination |
| :--- | :--- |
| Starting a brand-new complex task | [CO-STAR Blueprint](../01-foundations/co-star.md) + [Negative Guardrails](../03-verification-and-critique/negative-prompting.md) |
| Enforcing strict style or mapping | [Few-Shot](../01-foundations/few-shot.md) + [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md) |
| Math, debugging, or logic analysis | [Chain-of-Thought](../02-reasoning/chain-of-thought.md) + [Self-Consistency Voting](../02-reasoning/self-consistency-voting.md) |
| Comparing architectural/strategic paths | [Tree-of-Thoughts](../02-reasoning/tree-of-thoughts.md) + [Multi-Persona Debate](../04-interactive-and-perspective/multi-persona-debate.md) |
| Analyzing large pasted docs/logs/code | [XML Context Grounding](../05-context-and-format/xml-context-grounding.md) + [Zero-Shot Guardrails](../01-foundations/zero-shot-guardrails.md) |
| Requirements are fuzzy or incomplete | [Flipped Interaction](../04-interactive-and-perspective/flipped-interaction.md) + [Prompt Chaining](../02-reasoning/prompt-chaining.md) |
| Building a multi-part guide or app | [Skeleton-of-Thought](../05-context-and-format/skeleton-of-thought.md) + [Prompt Chaining](../02-reasoning/prompt-chaining.md) |
| High-stakes writing or communication | [Reflexion](../03-verification-and-critique/reflexion.md) + [Rubric Self-Scoring](../03-verification-and-critique/rubric-self-scoring.md) |
| Matching an author's exact voice | [Style & Voice Cloning](../05-context-and-format/style-and-voice-cloning.md) + [Few-Shot](../01-foundations/few-shot.md) |
| Learning or coaching someone deeply | [Socratic Tutor](../04-interactive-and-perspective/socratic-tutor.md) + [Tiered Calibration](../04-interactive-and-perspective/tiered-calibration.md) |
