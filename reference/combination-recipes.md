# High-Power Combination Recipes

Stacking 2-3 techniques unlocks stronger reliability than any single pattern alone:

### 1. The "Zero-Hallucination Document Analyst"
- **Formula:** [XML Context Grounding](../05-context-and-format/xml-context-grounding.md) + [Chain-of-Thought](../02-reasoning/chain-of-thought.md) + [Negative Guardrails](../03-verification-and-critique/negative-prompting.md)
- **Best for:** Auditing contracts, medical policies, logs, or financial records where guessing is unacceptable.

### 2. The "Strategic Decision Engine"
- **Formula:** [Flipped Interaction](../04-interactive-and-perspective/flipped-interaction.md) -> [Tree-of-Thoughts](../02-reasoning/tree-of-thoughts.md) + [Multi-Persona Debate](../04-interactive-and-perspective/multi-persona-debate.md)
- **Best for:** Architecture choices, vendor selection, or major organizational trade-offs.

### 3. The "Production Deliverable Builder"
- **Formula:** [Prompt Chaining](../02-reasoning/prompt-chaining.md) + [CO-STAR Blueprint](../01-foundations/co-star.md) + [Rubric Self-Scoring](../03-verification-and-critique/rubric-self-scoring.md)
- **Best for:** Multi-chapter guides, full software modules, curricula, or board-level strategy docs.

### 4. The "Verified Research & Comparison Brief"
- **Formula:** [Step-Back Prompting](../02-reasoning/step-back.md) + [Chain-of-Verification](../03-verification-and-critique/chain-of-verification.md) + [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md)
- **Best for:** Technical evaluations, regulatory summaries, and structured comparison matrices.

### 5. The "Bulletproof Logic & Math Solver"
- **Formula:** [Chain-of-Thought](../02-reasoning/chain-of-thought.md) + [Self-Consistency Multi-Path Voting](../02-reasoning/self-consistency-voting.md) + [Negative Guardrails](../03-verification-and-critique/negative-prompting.md)
- **Best for:** Financial models, SQL query optimization, concurrency debugging, and pricing math.

### 6. The "Authentic Voice Long-Form Writer"
- **Formula:** [Style & Voice Cloning](../05-context-and-format/style-and-voice-cloning.md) + [Skeleton-of-Thought](../05-context-and-format/skeleton-of-thought.md) + [Reflexion](../03-verification-and-critique/reflexion.md)
- **Best for:** Ghostwriting articles, scripts, RFCs, or books that sound unmistakably human and cohesive.
