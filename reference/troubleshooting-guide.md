# Prompt Debugging & Troubleshooting Guide

| Symptom in AI Output | Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| **Output is generic, vague, or shallow** | Missing Role, Audience, or Concrete Constraints | Switch to [CO-STAR](../01-foundations/co-star.md) or add [Step-Back](../02-reasoning/step-back.md). |
| **AI hallucinates facts outside docs** | Instructions and source text are blurred together | Wrap source data in `<context>` XML tags ([XML Context Grounding](../05-context-and-format/xml-context-grounding.md)) and add `"State 'Not found' if absent."` |
| **Formatting breaks or adds chatter** | Conversational default bias | Add 2-3 [Few-Shot](../01-foundations/few-shot.md) examples + [Negative Guardrails](../03-verification-and-critique/negative-prompting.md): `"Output valid JSON/table ONLY."` |
| **Math, code, or logic has subtle bugs** | Model jumped to an answer without intermediate steps | Enforce [Chain-of-Thought](../02-reasoning/chain-of-thought.md) or 3-path [Self-Consistency Voting](../02-reasoning/self-consistency-voting.md). |
| **Long responses lose quality halfway** | Context fatigue from asking for everything at once | Use [Skeleton-of-Thought](../05-context-and-format/skeleton-of-thought.md) or [Prompt Chaining](../02-reasoning/prompt-chaining.md) stage-by-stage. |
| **First draft is mediocre / cliché** | Single-pass generation without self-critique | Add [Reflexion](../03-verification-and-critique/reflexion.md) or a 5-point [Rubric Self-Scoring](../03-verification-and-critique/rubric-self-scoring.md) gate. |
| **Output misses your real requirements** | Underspecified prompt with hidden assumptions | Start with [Flipped Interaction](../04-interactive-and-perspective/flipped-interaction.md) so the AI interviews you with 5 questions first. |
| **Writing sounds robotic or off-brand** | No linguistic style fingerprint provided | Feed 2-3 real writing samples through [Style & Voice Cloning](../05-context-and-format/style-and-voice-cloning.md) before drafting. |
| **Decision/plan feels one-sided** | Single perspective overlooks competing trade-offs | Stress-test with [Multi-Persona Debate](../04-interactive-and-perspective/multi-persona-debate.md) or [Tree-of-Thoughts](../02-reasoning/tree-of-thoughts.md). |
| **Re-typing messy prompts repeatedly** | No reusable template engineered for that workflow | Use [Meta-Prompting](../05-context-and-format/meta-prompting.md) once to generate a reusable XML-delimited template. |
