# Changelog

All notable updates to this library follow version tags pushed to GitHub. Only cut a new `v*` tag (such as `v1.3`) when you want a permanent Release snapshot; regular pushes to `main` refresh artifacts in the Actions tab for 90 days.

## [Unreleased]

### Added
- **One-command local build (`scripts/build-all.ps1`):** Runs validation plus all 4 `dist\` builds in one call, with optional `-SkipValidation`, `-SkipTimestamp`, and `-OpenHtml` flags.
- **MIT `LICENSE`:** Added repo-root MIT license under `RakeshaHG` so the project is ready whenever you choose to make it public.
- **Candidate drafts in `my-prompts/`:** Added `agentic-tool-calling-spec.md` and `prompt-evaluation-harness.md` as testable sandbox drafts (keeping core counts at 21 frameworks / 105 examples until promoted).

### Changed
- Updated `README.md` with the MIT badge, `build-all.ps1` quickstart, release-tagging habit, and pre-public checklist (including GitHub Pages note).
- Updated `my-prompts/README.md` with links to the two starter candidates, promotion workflow, and pre-public privacy reminder.

## [v1.2] — 2026-12-30

### Added
- **GitHub polish:** Minimalist dark black-and-orange nested-contour banner (`assets/banner.svg`), static badges, Mermaid decision flowchart, and collapsible `<details>` category sections in `README.md`.
- **Full cross-linking:** Added `Pair with` and `Navigation` footers across all 21 framework files, and linked every `#01`–`#21` cheat-sheet item and stacking formula to its full Markdown guide.
- **Offline HTML Prompt Builder:** Added `scripts/prompt-library-template.html` and `scripts/build-html.ps1` to generate a single self-contained `dist/prompt-library.html` with search, category filters, live `[PLACEHOLDER]` input fields, one-click copy, worked examples, cheat-sheet grid, and reference tabs.
- **Standalone plain-text cheat sheet:** Added `scripts/build-cheat-sheet.ps1` to generate Markdown-free `dist/prompting_cheat_sheet.txt`.
- **Framework scaffolder:** Added `scripts/new-framework.ps1` to create consistently formatted new patterns.
- **Personal workspace:** Added `my-prompts/README.md` to keep custom day-to-day prompts separate from the core 21 frameworks.
- **Release & CI upgrades:** Updated `.github/workflows/build-master.yml` to build, validate, upload (unzipped), and attach all 4 bundles (`master_prompting_library.txt`, `master_prompting_library_full.txt`, `prompting_cheat_sheet.txt`, `prompt-library.html`) on version tags.

### Changed
- Tightened `scripts/validate-library.ps1` to verify `assets/banner.svg`, framework index coverage in `README.md` and `reference/cheat-sheet.md`, back-links to `README.md`, balanced Mermaid fences, and HTML template integrity.

## [v1.1] — 2026-12-30

### Added
- GitHub Actions workflow (`.github/workflows/build-master.yml`) for automated builds, unzipped artifact uploads, and release attachments on `v*` tags.
- Cross-platform validator (`scripts/validate-library.ps1`) checking links, JSON schemas, XML tag pairs, trailing whitespace, and consecutive blank lines.

### Changed
- Expanded `01-foundations/co-star.md` with explicit `# AUDIENCE` and `# STYLE` sections across the template and all 5 examples.
- Added tailored **Stage 2** follow-up prompts to all 5 examples in `02-reasoning/prompt-chaining.md`.
- Added 3 rows to `reference/troubleshooting-guide.md` (10 symptoms total).
- Made `scripts/build-master.ps1` count frameworks/examples dynamically with `-OutputPath` and `-SkipTimestamp`.
- Cleaned minor bracket placeholder inconsistencies and stray blank lines.

## [v1.0] — 2026-12-30

### Added
- Initial modular split into 5 category folders (21 frameworks, 105 worked examples), 4 reference guides, PowerShell build/push scripts, `.gitignore`, and `.gitattributes`.
- Corrected master header count (21 frameworks / 105 examples), separated Prompt Chaining and Skeleton-of-Thought in `reference/cheat-sheet.md`, and added all 6 combination formulas.
