# Master Prompting Library

**Interactive Web Workbench · 21 Core Frameworks · 105 Worked Examples · Installable PWA (iOS, Android, Browser) · Free-Tier Gemini Runner**

Built from **[RakeshaHG/master-prompting-library](https://github.com/RakeshaHG/master-prompting-library)** · **[MIT License](./LICENSE)**

Search every framework and worked example, fill `[PLACEHOLDER]` inputs with live highlighting, run a 100% local **Pre-Paste Readiness Check**, stack multi-framework recipes, diagnose failing AI outputs, install as an offline-ready standalone app (`PromptLib`), and test prompts live on Google's free-tier Gemini models (`~0.9–2s` on Flash Lite) with zero server retention.

[Demo](#interactive-demo) · [Features](#features) · [Live Sample Outputs](#live-sample-outputs) · [Install as App](#install-as-app) · [Free-Tier & Speed](#free-tier-cost-and-speed) · [21 Frameworks](#all-21-core-frameworks) · [API Reference](#server-api-reference) · [Quick Start](#quick-start) · [Add to Existing Repo](#add-to-rakeshahgmaster-prompting-library) · [Tech Stack](#tech-stack) · [License & Disclaimers](#licensing-and-disclaimers)

---

## Interactive Demo

The walkthrough below captures the entire app in action: opening the catalog, filling `[PLACEHOLDER]` fields, adding a custom prompt via **+ New Prompt**, running **4 real live prompts** in **Instant** mode (`gemini-3.5-flash-lite`)—CO-STAR risk table, Custom Release Readiness Gate, XML incident log audit, and Schema-First JSON extraction—plus the Wizard, Recipe Stacker, Cheat Sheet, and Installable PWA:

![Master Prompting Library Full Interactive Walkthrough with 4 Live Gemini Runs](docs/demo.gif)

**[↑ Back to top](#master-prompting-library)**

---

## Features

| View / Tool | What It Does | Source |
| :--- | :--- | :--- |
| **Framework Catalog & Search (`/`)** | Filter 21 core frameworks, 105 worked examples, and custom drafts by keyword, category, or favorites. Press `/` anywhere to jump to search. | [`LibraryOverview.tsx`](src/components/LibraryOverview.tsx) · [`Sidebar.tsx`](src/components/Sidebar.tsx) |
| **Live `[PLACEHOLDER]` Studio** | Auto-extracts `[TOKEN]` fields, highlights filled vs. unfilled tokens, tracks word/char/token counts, and runs a 100% local **Pre-Paste Readiness Check**. | [`FrameworkStudio.tsx`](src/components/FrameworkStudio.tsx) · [`promptHelpers.ts`](src/utils/promptHelpers.ts) |
| **Live Gemini Runner (`Ctrl/⌘ + Enter`)** | Streams formatted Markdown live (`POST /api/gemini/run`), defaults to **Instant** (`gemini-3.5-flash-lite`), runs structured **Audit & Refine** (`POST /api/gemini/refine`), and saves the last 30 runs locally. | [`GeminiRunnerPanel.tsx`](src/components/GeminiRunnerPanel.tsx) · [`server.ts`](server.ts) |
| **5-Step Decision Wizard** | Interactive router mirroring [`selection-matrix.md`](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/selection-matrix.md) plus the 10-row Task Pairing Matrix. | [`DecisionWizard.tsx`](src/components/DecisionWizard.tsx) |
| **Multi-Framework Recipe Stacker** | Launches all 6 stacks from [`combination-recipes.md`](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/combination-recipes.md) or builds custom 2–4 stage pipelines (`->` or `+`). | [`RecipeStacker.tsx`](src/components/RecipeStacker.tsx) |
| **10-Symptom Troubleshooter** | Filterable diagnostic table from [`troubleshooting-guide.md`](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/troubleshooting-guide.md) linking directly to fix frameworks and stacks. | [`TroubleshooterView.tsx`](src/components/TroubleshooterView.tsx) |
| **1-Page Printable Cheat Sheet** | All 21 micro-templates from [`cheat-sheet.md`](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/cheat-sheet.md) with 1-click copy, print view, and `.txt` export. | [`CheatSheetView.tsx`](src/components/CheatSheetView.tsx) |
| **Custom Sandbox & JSON Backup** | Pre-seeded with [`agentic-tool-calling-spec.md`](https://github.com/RakeshaHG/master-prompting-library/blob/main/my-prompts/agentic-tool-calling-spec.md) and [`prompt-evaluation-harness.md`](https://github.com/RakeshaHG/master-prompting-library/blob/main/my-prompts/prompt-evaluation-harness.md). Clone core templates and export/import JSON workspace backups. | [`CustomSandboxView.tsx`](src/components/CustomSandboxView.tsx) · [`useWorkspaceStorage.ts`](src/hooks/useWorkspaceStorage.ts) |
| **Installable PWA (iOS · Android · Browser)** | Install as a standalone home-screen or desktop app shortcut with offline service worker caching for all 21 frameworks and 105 examples, plus guided iOS Safari / Android / desktop install prompts. | [`PWAInstallButton.tsx`](src/components/PWAInstallButton.tsx) · [`usePWAInstall.ts`](src/hooks/usePWAInstall.ts) |

**[↑ Back to top](#master-prompting-library)**

---

## Live Sample Outputs

Three representative sample outputs from this app's **Instant** (`gemini-3.5-flash-lite`) runner are printed below (the interactive demo GIF above also captures the 4th live run, the Custom Release Readiness Gate prompt):

### Run #1 — CO-STAR Executive Risk Table (`5.7s`)

| Risk | Severity | Mitigation | Owner |
| :--- | :--- | :--- | :--- |
| **Data Desynchronization During Dual-Write Phase** | Critical | Implement an Outbox Pattern with Debezium CDC streaming via Kafka and idempotent consumers so state mutations stay consistent across legacy Oracle and cloud PostgreSQL. | Lead Data Engineer |
| **Distributed Transaction Rollback Failures** | High | Replace synchronous cross-service transactions with an orchestration-based Saga Pattern (Temporal.io), explicit compensating transactions, and Resilience4j circuit breakers. | Backend Architecture Lead |
| **Latency Spike Under Peak Load** | High | Enable gRPC payload compression, add Redis caching for static policyholder data, and autoscale EKS node groups with Karpenter tied to CloudWatch metrics. | DevOps/SRE Lead |

### Run #2 — XML-Delimited Incident Log Audit (`0.9s`)

```text
1. HTTP 503 upstream timeout on /v2/checkout (pool=0/32), caused by max_connections=200 being reached by worker-batch-04 on the primary database.
2. Not found in provided context.
```

### Run #3 — Schema-First Strict JSON Extraction (`0.9s`)

```json
{
  "customer": "Acme Corp",
  "severity": "P1",
  "component": "Identity",
  "sla_hours": 2,
  "action_required": "SSO SAML login failing for all 400 EMEA users since 09:00 UTC"
}
```

### Structured Audit & Refine (`POST /api/gemini/refine`)

```json
{
  "summary": "Clear role and Markdown table contract, but wrap meeting notes in <context> tags and define a missing-owner fallback.",
  "strengths": [
    "Explicit executive audience and Q3 decision gate.",
    "Concrete negative constraint banning generic advice."
  ],
  "gaps": [
    "Missing <context> wrapper around pasted architecture notes.",
    "No fallback rule when an owner role is absent from source material."
  ],
  "refinedPrompt": "# ROLE\nAct as a Senior Technical Program Manager...\n<context>\n[PASTE_ARCHITECTURE_MEETING_NOTES]\n</context>"
}
```

### Recipe 01 Stacker Output (`XML Grounding + CoT + Negative Guardrails`)

```text
=== LAYER 1: XML-DELIMITED CONTEXT GROUNDING ===
Read <context> strictly. If absent, respond: "Not found in provided context."
<context>[PASTE_SOURCE_DOCUMENT_OR_LOGS]</context>
----------------------------------------
=== LAYER 2: CHAIN-OF-THOUGHT (COT) ===
Solve [PROBLEM_OR_AUDIT_QUESTION] step by step before the final conclusion.
----------------------------------------
=== LAYER 3: NEGATIVE PROMPTING & BOUNDARY GUARDRAILS ===
DO NOT extrapolate unstated policies or add conversational filler.
```

**[↑ Back to top](#master-prompting-library)**

---

## Install as App

**Master Prompting Library (`PromptLib`)** is a full Progressive Web App (PWA) with a Web App Manifest, adaptive/maskable icons, iOS `apple-touch-icon.png`, offline service worker caching, and an in-app **Install App / Shortcut** button (in the sidebar footer and Library overview).

| Platform | How to Install |
| :--- | :--- |
| **iOS / iPadOS (Safari)** | Open the app URL in **Safari**, tap **Share** → **Add to Home Screen** → **Add** (or tap **Install App / Shortcut** inside the app for guided steps). |
| **Android (Chrome / Edge)** | Tap **Install App** inside the app for the native prompt, or open browser menu (`⋮`) → **Install app** / **Add to Home screen**. |
| **Desktop (Chrome / Edge / Safari)** | Click **Install App** in the sidebar, click the address-bar install icon (Chrome/Edge), or choose **File → Add to Dock** (macOS Safari). |

- **Works Offline**: All 21 frameworks, 105 worked examples, `[PLACEHOLDER]` builder, Readiness Check, Decision Wizard, Recipe Stacker, Troubleshooter, Cheat Sheet, custom drafts, presets, and exports work offline after first visit (with a bottom-left offline banner when disconnected).
- **Requires Connection**: Only the live **Run in Gemini** and **Audit & Refine** buttons require internet access.

**[↑ Back to top](#master-prompting-library)**

---

## Free-Tier Cost and Speed

- **Cost with a Free-Tier API Key (no billing attached): $0 — you will not be charged.**
- **Zero Automatic Calls**: Browsing, searching, filling `[PLACEHOLDER]` fields, running the **Pre-Paste Readiness Check**, Decision Wizard, Recipe Stacker, Troubleshooter, Cheat Sheet, and exports make **0 API calls**. Gemini is contacted *only* when you click **Run in Gemini** (`Ctrl/⌘ + Enter`) or **Audit & Refine**.
- **Strict Free-Tier Model Routing (`store: false`)**: Paid-only models are never called. Every call disables server-side prompt storage (`store: false`) and reuses a singleton server client for low latency:

| Runner Depth | Free-Tier Model | Thinking Level | Typical Speed | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Instant** *(Default)* | `gemini-3.5-flash-lite` | `minimal` (no thinking) | `~0.9–3s` | Fast prompt checks, extractions, formatting |
| **Fast** | `gemini-3.5-flash-lite` | `low` | `~2–4s` | Light reasoning with low latency |
| **Balanced** | `gemini-helium` | `medium` | `~8–15s` | Complex strategy, multi-step analysis |
| **Deep** | `gemini-helium` | `high` | `~15–25s` | Deep audits, adversarial debates, root-cause chains |
| **Audit & Refine** | `gemini-3.5-flash-lite` | `minimal` (JSON schema) | `~1.5–3s` | Structured prompt critique & drop-in upgrade |

- **Rate-Limit Handling**: If a free-tier key hits its per-minute or daily cap (`429 RESOURCE_EXHAUSTED`), the runner shows a clear inline notice with a retry button instead of billing you.

**[↑ Back to top](#master-prompting-library)**

---

## All 21 Core Frameworks

Every template and all 105 worked examples are bundled offline inside [`src/data/library.json`](src/data/library.json) and link back to their source files in **[RakeshaHG/master-prompting-library](https://github.com/RakeshaHG/master-prompting-library)**:

- **01. Foundations (15 examples)**: [CO-STAR](https://github.com/RakeshaHG/master-prompting-library/blob/main/01-foundations/co-star.md) · [Zero-Shot Guardrails](https://github.com/RakeshaHG/master-prompting-library/blob/main/01-foundations/zero-shot-guardrails.md) · [Few-Shot](https://github.com/RakeshaHG/master-prompting-library/blob/main/01-foundations/few-shot.md)
- **02. Reasoning (25 examples)**: [Chain-of-Thought](https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/chain-of-thought.md) · [Tree-of-Thoughts](https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/tree-of-thoughts.md) · [Step-Back](https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/step-back.md) · [Prompt Chaining](https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/prompt-chaining.md) · [Self-Consistency](https://github.com/RakeshaHG/master-prompting-library/blob/main/02-reasoning/self-consistency-voting.md)
- **03. Verification & Critique (20 examples)**: [Reflexion](https://github.com/RakeshaHG/master-prompting-library/blob/main/03-verification-and-critique/reflexion.md) · [Chain-of-Verification](https://github.com/RakeshaHG/master-prompting-library/blob/main/03-verification-and-critique/chain-of-verification.md) · [Negative Prompting](https://github.com/RakeshaHG/master-prompting-library/blob/main/03-verification-and-critique/negative-prompting.md) · [Rubric Self-Scoring](https://github.com/RakeshaHG/master-prompting-library/blob/main/03-verification-and-critique/rubric-self-scoring.md)
- **04. Interactive & Perspective (20 examples)**: [Flipped Interaction](https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/flipped-interaction.md) · [Multi-Persona Debate](https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/multi-persona-debate.md) · [Tiered Calibration](https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/tiered-calibration.md) · [Socratic Tutor](https://github.com/RakeshaHG/master-prompting-library/blob/main/04-interactive-and-perspective/socratic-tutor.md)
- **05. Context & Format (25 examples)**: [XML Context Grounding](https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/xml-context-grounding.md) · [Schema-First Extraction](https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/schema-first-extraction.md) · [Meta-Prompting](https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/meta-prompting.md) · [Skeleton-of-Thought](https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/skeleton-of-thought.md) · [Style & Voice Cloning](https://github.com/RakeshaHG/master-prompting-library/blob/main/05-context-and-format/style-and-voice-cloning.md)
- **Reference Guides**: [Selection Matrix](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/selection-matrix.md) · [Combination Recipes](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/combination-recipes.md) · [Troubleshooting Guide](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/troubleshooting-guide.md) · [1-Page Cheat Sheet](https://github.com/RakeshaHG/master-prompting-library/blob/main/reference/cheat-sheet.md)

**[↑ Back to top](#master-prompting-library)**

---

## Server API Reference

Served by [`server.ts`](server.ts) on port `3000` using `@google/genai` `ai.interactions.create` (`store: false`, server-side `GEMINI_API_KEY` only):

| Endpoint | Method | Body | Response |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | — | `{ ok: true, fastModel, deepModel, configured }` |
| `/api/gemini/run` | `POST` | `{ prompt, systemInstruction?, thinkingLevel? }` | SSE stream (`status`, `delta`, `done`, `error`) |
| `/api/gemini/refine` | `POST` | `{ prompt, frameworkTitle?, whenToUse? }` | JSON `{ summary, strengths[], gaps[], refinedPrompt, model }` |

**[↑ Back to top](#master-prompting-library)**

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Add a free-tier Gemini key for live runs (skip for offline-only mode)
cp .env.example .env
# Set GEMINI_API_KEY="your-free-tier-key" inside .env

# 3. Run Express + Vite dev server on http://localhost:3000
npm run dev

# 4. Type-check and build production bundle
npm run lint
npm run build

# 5. Start production server
NODE_ENV=production npm start
```

**[↑ Back to top](#master-prompting-library)**

---

## Add to `RakeshaHG/master-prompting-library`

Drop this app into a `web/` subfolder of **[RakeshaHG/master-prompting-library](https://github.com/RakeshaHG/master-prompting-library)** without altering the root Markdown playbook or PowerShell build scripts:

```bash
# Option A: Copy into web/ on a new branch
git clone https://github.com/RakeshaHG/master-prompting-library.git
cd master-prompting-library
git checkout -b feat/interactive-web-workbench
mkdir -p web
rsync -av --exclude='node_modules' --exclude='dist' --exclude='.git' --exclude='.env*' --exclude='.aistudio' /path/to/exported-app/ ./web/
git add web/
git commit -m "Add interactive Master Prompting Library web workbench under web/"
git push -u origin feat/interactive-web-workbench
```

```powershell
# Option A (Windows PowerShell): Extract exported zip into web\ on a new branch
git clone https://github.com/RakeshaHG/master-prompting-library.git
cd master-prompting-library
git checkout -b feat/interactive-web-workbench
$tmp = Join-Path $env:TEMP "mpl-web-export"
Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
Expand-Archive -Path "C:\path\to\exported-app.zip" -DestinationPath $tmp -Force
Remove-Item (Join-Path $tmp ".aistudio") -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path ".\web" -Force | Out-Null
Copy-Item -Path (Join-Path $tmp "*") -Destination ".\web" -Recurse -Force
git add web/
git commit -m "Add interactive Master Prompting Library web workbench under web/"
git push -u origin feat/interactive-web-workbench
```

```bash
# Option B: After pushing this app to a companion GitHub repo via AI Studio's GitHub panel
git subtree add --prefix=web https://github.com/RakeshaHG/<companion-repo>.git main --squash
git push origin main
```

**[↑ Back to top](#master-prompting-library)**

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/), [Lucide React](https://lucide.dev/) |
| **Markdown Rendering** | [`react-markdown`](https://github.com/remarkjs/react-markdown), [`remark-gfm`](https://github.com/remarkjs/remark-gfm) |
| **Backend & AI SDK** | [Express 4](https://expressjs.com/), [`@google/genai`](https://www.npmjs.com/package/@google/genai) (`gemini-3.5-flash-lite` + `gemini-helium`, `store: false`) |
| **Build, PWA & Persistence** | [Vite 8](https://vite.dev/), [`vite-plugin-pwa`](https://vite-pwa-org.netlify.app/), [`tsx`](https://tsx.is/), bundled [`src/data/library.json`](src/data/library.json), browser `localStorage` |

**[↑ Back to top](#master-prompting-library)**

---

## Licensing and Disclaimers

- **License**: Released under the **[MIT License](./LICENSE)** (`Copyright (c) 2026 RakeshaHG`), matching **[RakeshaHG/master-prompting-library](https://github.com/RakeshaHG/master-prompting-library/blob/main/LICENSE)**.
- **Free-Tier Billing Notice**: Using a free-tier Gemini API key with no billing account attached incurs **$0** (Google enforces rate/daily limits instead of charging). If you attach a billing-enabled key, standard Google AI API rates apply. All non-AI features run locally with zero API calls.
- **Privacy & Verification**: Workspace state stays in your browser's `localStorage`, and live Gemini calls pass `store: false`. Do not paste confidential secrets or regulated PII into cloud runs, and always verify AI outputs before production use. Software and templates are provided **"AS IS"** without warranty.

**[↑ Back to top](#master-prompting-library)**
