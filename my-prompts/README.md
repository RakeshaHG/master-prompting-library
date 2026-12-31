# My Custom Prompts

Use this folder for personal, project-specific, or work-in-progress prompts that sit outside the 21 core frameworks.

## Included Starter Candidates

Test these in real workflows first—only promote them into core folders once you reuse them regularly:

- [Agentic & Tool-Calling Specification](agentic-tool-calling-spec.md) — bounded tool contracts and confirmation gates (`05-context-and-format`)
- [Prompt Evaluation & Test-Case Harness](prompt-evaluation-harness.md) — golden-set test cases and hard-gate scoring (`03-verification-and-critique`)

## Promote a Pattern to Core

When a custom prompt proves broadly reusable, scaffold its core file with:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\new-framework.ps1 -Category 02-reasoning -Slug my-pattern -Title "My Pattern" -WhenToUse "Describe when to reach for it."
```

Then copy in your refined template and 5 worked examples, link it in `README.md` and `reference/cheat-sheet.md`, and run `.\scripts\build-all.ps1`.

## Rules & Going-Public Check

- **Separate from core counts:** Files in `my-prompts/` are intentionally excluded from core framework counts and strict CI checks in `scripts/validate-library.ps1` and `scripts/build-master.ps1`.
- **No secrets or sensitive data:** Avoid saving API keys, credentials, private customer data, or internal company notes here—even in a private repository.
- **Before switching the repo to Public:** Review every file in `my-prompts/` (and check past Git commits if anything private was ever committed), confirm no personal identifiers remain, and review the root [MIT License](../LICENSE).

[← Back to Library Index](../README.md)
