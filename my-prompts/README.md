# My Custom Prompts

Use this folder for personal, project-specific, or work-in-progress prompts that sit outside the 21 core frameworks.

- **Separate from core counts:** Files in `my-prompts/` are intentionally excluded from the core framework counts and strict CI checks in `scripts/validate-library.ps1` and `scripts/build-master.ps1`.
- **Keep it clean:** Avoid saving credentials, API keys, private customer data, or sensitive internal records here—even in a private repository.
- **Ready to graduate?** When a custom pattern proves broadly reusable, promote it into one of the five category folders with:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\new-framework.ps1 -Category 02-reasoning -Slug my-pattern -Title "My Pattern" -WhenToUse "Describe when to reach for it."
```

[← Back to Library Index](../README.md)
