# Master Prompting Library

Version-controlled library of **21 core prompt engineering frameworks** and **105 worked examples** across engineering, product, analytics, research, and writing workflows.

## Structure

| Folder | Focus | Files |
| :--- | :--- | :--- |
| `01-foundations/` | CO-STAR blueprint, zero-shot guardrails, few-shot pattern matching | 3 |
| `02-reasoning/` | Stepwise logic, branching, step-back, chaining, self-consistency voting | 5 |
| `03-verification-and-critique/` | Reflexion, CoVe fact-checking, negative guardrails, rubric gating | 4 |
| `04-interactive-and-perspective/` | Flipped interaction, multi-persona debate, Feynman tiers, Socratic tutor | 4 |
| `05-context-and-format/` | XML grounding, schema-first JSON, meta-prompting, skeleton expansion, voice cloning | 5 |
| `reference/` | Selection matrix, combination recipes, troubleshooting guide, 1-page cheat sheet | 4 |
| `scripts/` | PowerShell utilities for validating, building `.txt` bundles, and pushing to GitHub | 3 |
| `.github/workflows/` | Automated validation, unzipped `.txt` builds, and release assets | 1 |

## Framework Index

### 01-foundations
- [CO-STAR Framework (Universal Master Blueprint)](01-foundations/co-star.md) — 5 examples
- [Zero-Shot with Explicit Guardrails](01-foundations/zero-shot-guardrails.md) — 5 examples
- [Few-Shot (In-Context) Prompting](01-foundations/few-shot.md) — 5 examples

### 02-reasoning
- [Chain-of-Thought (CoT)](02-reasoning/chain-of-thought.md) — 5 examples
- [Tree-of-Thoughts (ToT) / Multi-Branch Exploration](02-reasoning/tree-of-thoughts.md) — 5 examples
- [Step-Back Prompting](02-reasoning/step-back.md) — 5 examples
- [Prompt Chaining (Least-to-Most Decomposition)](02-reasoning/prompt-chaining.md) — 5 examples
- [Self-Consistency (Multi-Path Voting)](02-reasoning/self-consistency-voting.md) — 5 examples

### 03-verification-and-critique
- [Reflexion (Draft -> Critique -> Refine)](03-verification-and-critique/reflexion.md) — 5 examples
- [Chain-of-Verification (CoVe)](03-verification-and-critique/chain-of-verification.md) — 5 examples
- [Negative Prompting & Boundary Guardrails](03-verification-and-critique/negative-prompting.md) — 5 examples
- [Rubric-Based Self-Scoring & Iterative Gate](03-verification-and-critique/rubric-self-scoring.md) — 5 examples

### 04-interactive-and-perspective
- [Flipped Interaction (Clarify-First Protocol)](04-interactive-and-perspective/flipped-interaction.md) — 5 examples
- [Multi-Persona / Adversarial Debate](04-interactive-and-perspective/multi-persona-debate.md) — 5 examples
- [Tiered Cognitive Calibration (Feynman / Multi-Level)](04-interactive-and-perspective/tiered-calibration.md) — 5 examples
- [Socratic Tutor / Guided Discovery](04-interactive-and-perspective/socratic-tutor.md) — 5 examples

### 05-context-and-format
- [XML-Delimited Context Grounding](05-context-and-format/xml-context-grounding.md) — 5 examples
- [Schema-First Structured Extraction](05-context-and-format/schema-first-extraction.md) — 5 examples
- [Meta-Prompting (The Prompt Generator)](05-context-and-format/meta-prompting.md) — 5 examples
- [Skeleton-of-Thought (Outline-First Parallel Expansion)](05-context-and-format/skeleton-of-thought.md) — 5 examples
- [Style & Voice Cloning (Linguistic Fingerprinting)](05-context-and-format/style-and-voice-cloning.md) — 5 examples

### Reference Guides
- [Quick-Reference Selection Matrix](reference/selection-matrix.md)
- [High-Power Combination Recipes](reference/combination-recipes.md)
- [Prompt Debugging & Troubleshooting Guide](reference/troubleshooting-guide.md)
- [1-Page Prompting Cheat Sheet (21 Micro-Templates)](reference/cheat-sheet.md)

## Download Combined `.txt` Files (No PC Required)

Every push to `main` runs **Build Master Prompting Library** in GitHub Actions:

- **Latest builds (Actions tab):** Open the most recent workflow run and download `master_prompting_library.txt` (core library) or `master_prompting_library_full.txt` (includes the 1-page cheat sheet) directly—uploaded **unzipped** for easy mobile reading (kept for 90 days).
- **Permanent snapshots (Releases tab):** Whenever you push a version tag (for example, `v1.1`), both `.txt` files attach permanently to that GitHub Release.

## Local Validation & Build (Windows PowerShell)

Validate links, JSON schemas, XML tag balance, and formatting:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\validate-library.ps1
```

Rebuild `dist\master_prompting_library.txt` locally (gitignored, UTF-8 without BOM):

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\build-master.ps1
```

Add `-IncludeCheatSheet` to append `reference/cheat-sheet.md`, or `-OutputPath dist\master_prompting_library_full.txt` to write a separate bundle.
