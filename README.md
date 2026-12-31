> **Interactive Web Workbench (PWA):** Looking for a live `[PLACEHOLDER]` builder, decision wizard, recipe stacker, offline app install, or optional Gemini runner? See **[`web/README.md`](web/README.md)**.

<p align="center">
  <img src="assets/banner.svg" alt="Master Prompting Library" width="100%" />
</p>

<p align="center">
  <img alt="Frameworks: 21" src="https://img.shields.io/badge/Frameworks-21-F97316?style=flat-square&labelColor=0B0B0D" />
  <img alt="Examples: 105" src="https://img.shields.io/badge/Examples-105-F97316?style=flat-square&labelColor=0B0B0D" />
  <img alt="Release: v1.2" src="https://img.shields.io/badge/Release-v1.2-F97316?style=flat-square&labelColor=0B0B0D" />
  <img alt="Offline HTML: Ready" src="https://img.shields.io/badge/Offline_HTML-Ready-F97316?style=flat-square&labelColor=0B0B0D" />
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-F97316?style=flat-square&labelColor=0B0B0D" />
</p>

Version-controlled playbook of **21 core prompt engineering frameworks** and **105 worked examples** across engineering, product, analytics, research, and writing workflows—complete with automated `.txt` exports and a self-contained offline HTML Prompt Builder.

## Quick Decision Map

```mermaid
flowchart LR
    G(["Start with your goal"]) --> Q1{"Unclear specs?"}
    Q1 -->|Yes| A["Flipped Interaction + Prompt Chaining"]
    Q1 -->|No| Q2{"Pasted docs / logs?"}
    Q2 -->|Yes| B["XML Grounding + Zero-Shot / CoT"]
    Q2 -->|No| Q3{"Math or trade-offs?"}
    Q3 -->|"Math / Bugs"| C["CoT + Self-Consistency"]
    Q3 -->|"Trade-offs"| D["ToT + Multi-Persona Debate"]
    Q3 -->|No| Q4{"Format or voice?"}
    Q4 -->|"JSON / Table"| E["Schema-First + Few-Shot"]
    Q4 -->|"Voice"| F["Style Cloning + Few-Shot"]
    Q4 -->|No| H["CO-STAR + Reflexion / Rubric"]

    click A "https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/flipped-interaction.md" _self
    click B "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/xml-context-grounding.md" _self
    click C "https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/chain-of-thought.md" _self
    click D "https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/tree-of-thoughts.md" _self
    click E "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/schema-first-extraction.md" _self
    click F "https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/style-and-voice-cloning.md" _self
    click H "https://github.com/RakeshaHG/master-prompting-library/blob/main/01-foundations/co-star.md" _self
```

Need the full routing table? See the [Quick-Reference Selection Matrix](reference/selection-matrix.md).

## Framework Library

<details open>
<summary><strong>01-foundations</strong> — 3 frameworks · 15 examples</summary>

- [CO-STAR Framework (Universal Master Blueprint)](01-foundations/co-star.md) — 5 examples
- [Zero-Shot with Explicit Guardrails](01-foundations/zero-shot-guardrails.md) — 5 examples
- [Few-Shot (In-Context) Prompting](01-foundations/few-shot.md) — 5 examples

</details>

<details>
<summary><strong>02-reasoning</strong> — 5 frameworks · 25 examples</summary>

- [Chain-of-Thought (CoT)](02-reasoning/chain-of-thought.md) — 5 examples
- [Tree-of-Thoughts (ToT) / Multi-Branch Exploration](02-reasoning/tree-of-thoughts.md) — 5 examples
- [Step-Back Prompting](02-reasoning/step-back.md) — 5 examples
- [Prompt Chaining (Least-to-Most Decomposition)](02-reasoning/prompt-chaining.md) — 5 examples
- [Self-Consistency (Multi-Path Voting)](02-reasoning/self-consistency-voting.md) — 5 examples

</details>

<details>
<summary><strong>03-verification-and-critique</strong> — 4 frameworks · 20 examples</summary>

- [Reflexion (Draft -> Critique -> Refine)](03-verification-and-critique/reflexion.md) — 5 examples
- [Chain-of-Verification (CoVe)](03-verification-and-critique/chain-of-verification.md) — 5 examples
- [Negative Prompting & Boundary Guardrails](03-verification-and-critique/negative-prompting.md) — 5 examples
- [Rubric-Based Self-Scoring & Iterative Gate](03-verification-and-critique/rubric-self-scoring.md) — 5 examples

</details>

<details>
<summary><strong>04-interactive-and-perspective</strong> — 4 frameworks · 20 examples</summary>

- [Flipped Interaction (Clarify-First Protocol)](04-interactive-and-perspective/flipped-interaction.md) — 5 examples
- [Multi-Persona / Adversarial Debate](04-interactive-and-perspective/multi-persona-debate.md) — 5 examples
- [Tiered Cognitive Calibration (Feynman / Multi-Level)](04-interactive-and-perspective/tiered-calibration.md) — 5 examples
- [Socratic Tutor / Guided Discovery](04-interactive-and-perspective/socratic-tutor.md) — 5 examples

</details>

<details>
<summary><strong>05-context-and-format</strong> — 5 frameworks · 25 examples</summary>

- [XML-Delimited Context Grounding](05-context-and-format/xml-context-grounding.md) — 5 examples
- [Schema-First Structured Extraction](05-context-and-format/schema-first-extraction.md) — 5 examples
- [Meta-Prompting (The Prompt Generator)](05-context-and-format/meta-prompting.md) — 5 examples
- [Skeleton-of-Thought (Outline-First Parallel Expansion)](05-context-and-format/skeleton-of-thought.md) — 5 examples
- [Style & Voice Cloning (Linguistic Fingerprinting)](05-context-and-format/style-and-voice-cloning.md) — 5 examples

</details>

## Reference & Custom Prompts

| Guide | Purpose |
| :--- | :--- |
| [Quick-Reference Selection Matrix](reference/selection-matrix.md) | Visual flowchart and task-to-framework pairing table |
| [High-Power Combination Recipes](reference/combination-recipes.md) | 6 multi-framework stacks for complex workflows |
| [Prompt Debugging & Troubleshooting Guide](reference/troubleshooting-guide.md) | 10 output symptoms mapped to root causes and fixes |
| [1-Page Prompting Cheat Sheet](reference/cheat-sheet.md) | All 21 micro-templates with direct links to full guides |
| [My Custom Prompts](my-prompts/README.md) | Sandbox folder for custom prompts & candidate drafts (outside core counts) |
| [Changelog](CHANGELOG.md) | Version history across tags |

## Downloads & Release Habit

Every push to `main` runs **Build Master Prompting Library** in GitHub Actions and publishes four **unzipped** files (kept 90 days in the Actions tab):

| File | Description |
| :--- | :--- |
| `prompt-library.html` | Self-contained offline Prompt Builder for Edge, Safari, and iPad (search, filters, live `[PLACEHOLDER]` inputs, one-click copy) |
| `master_prompting_library.txt` | Core combined text file (21 frameworks + 3 reference guides) |
| `master_prompting_library_full.txt` | Core bundle plus the 1-page cheat sheet |
| `prompting_cheat_sheet.txt` | Clean, Markdown-free 1-page plain-text cheat sheet |

**Release habit:** Regular pushes to `main` keep fresh downloadable artifacts in **Actions** for 90 days. Only push a version tag (for example, `v1.3`) when you want a permanent snapshot attached to the **Releases** tab.

## Local Commands (Windows PowerShell)

```powershell
# One-command validate + build all 4 offline bundles into dist\ (gitignored)
powershell -ExecutionPolicy Bypass -File .\scripts\build-all.ps1

# Optional flags: -SkipValidation | -SkipTimestamp | -OpenHtml
powershell -ExecutionPolicy Bypass -File .\scripts\build-all.ps1 -OpenHtml

# Scaffold a new core framework (only after testing it in my-prompts\)
powershell -ExecutionPolicy Bypass -File .\scripts\new-framework.ps1 -Category 02-reasoning -Slug my-framework -Title "My Framework" -WhenToUse "Describe when to use it."
```

Individual scripts remain available if needed: `validate-library.ps1`, `build-master.ps1`, `build-cheat-sheet.ps1`, and `build-html.ps1`.

## Going Public Later

This repository ships with an [MIT License](LICENSE). Before changing visibility from **Private** to **Public** in GitHub Settings:

1. Inspect `my-prompts/` (and past Git commits if anything sensitive was ever pushed) to ensure no secrets, private notes, or internal data remain.
2. Confirm the `LICENSE` copyright holder (`RakeshaHG`) matches how you want attribution displayed publicly.
3. Optional: once public, GitHub Pages becomes available without a paid plan if you ever want to serve `prompt-library.html` at a live URL.

---

<p align="center">
  <sub>Maintained under <code>RakeshaHG/master-prompting-library</code> · <a href="LICENSE">MIT License</a> · <a href="CHANGELOG.md">Changelog</a></sub>
</p>
