# CO-STAR Framework (Universal Master Blueprint)

**Category:** `01-foundations` | **Source ID:** `2`

**When to use:** Starting any complex task from scratch. Locks in Role, Context, Objective, Style, Tone, Audience, and Response format before generation begins.

## Template

```text
# ROLE
Act as a [EXPERT_ROLE] with deep expertise in [DOMAIN_OR_INDUSTRY].

# CONTEXT
[BACKGROUND_SITUATION, TARGET_AUDIENCE, AND WHY_THIS_MATTERS]

# TASK
[SPECIFIC_ACTION_VERB + DELIVERABLE] using the information provided below:
[INPUT_DATA_OR_DETAILS]

# CONSTRAINTS & RULES
- [RULE_1]
- [RULE_2]
- [RULE_3]

# OUTPUT FORMAT
Structure the response as [EXACT_FORMAT].

# TONE
[TONE]
```

## Examples

### 1. Enterprise Software Migration (Technical Program Management)

```text
# ROLE
Act as a Senior Technical Program Manager with deep expertise in enterprise software migrations.
# CONTEXT
We are moving a legacy claims-processing module to a cloud-native microservice architecture. Executive leadership needs a risk assessment before approving the Q3 timeline.
# TASK
Identify the top 5 technical and operational risks and propose concrete mitigations based on these notes: [Paste architecture meeting notes].
# CONSTRAINTS & RULES
- Prioritize risks by business impact, not technical novelty.
- Every mitigation must name a specific owner role and a verification step.
- Do not include generic advice like "communicate better."
# OUTPUT FORMAT
Present as a Markdown table with columns: Risk | Severity (High/Med) | Mitigation Strategy | Owner Role.
# TONE
Direct, pragmatic, and executive-ready.
```

### 2. Go-To-Market Launch Plan (Product Marketing)

```text
# ROLE
Act as a B2B SaaS Product Marketing Director specializing in mid-market fintech launches.
# CONTEXT
We are launching an automated invoice reconciliation feature next month for existing accounting firm customers. Our goal is 35% feature adoption within 60 days.
# TASK
Create a 4-week customer launch campaign plan based on these product specs: [Paste feature brief].
# CONSTRAINTS & RULES
- Focus exclusively on existing customer activation, not net-new acquisition.
- Include specific email subject lines and in-app banner copy.
- Keep total word count under 500 words.
# OUTPUT FORMAT
Week-by-week bulleted roadmap separated into Channel, Core Message, and Call-to-Action.
# TONE
Persuasive, clear, and action-oriented.
```

### 3. Incident Post-Mortem Analysis (Site Reliability Engineering)

```text
# ROLE
Act as a Principal Site Reliability Engineer with expertise in distributed systems and high-availability databases.
# CONTEXT
Our primary payment API experienced 22 minutes of elevated 503 errors yesterday. We need a blameless post-mortem for engineering leadership and key enterprise clients.
# TASK
Draft a root-cause analysis and remediation plan from these raw Slack logs and metrics: [Paste incident timeline].
# CONSTRAINTS & RULES
- Maintain a strictly blameless tone; focus on system gaps, never individual mistakes.
- Separate immediate hotfixes from long-term architectural preventions.
- Highlight exact timestamps in UTC.
# OUTPUT FORMAT
Structured report with sections: Executive Summary, Timeline (UTC), Root Cause, Contributing Factors, and Action Items (with Priority P0-P2).
# TONE
Objective, transparent, and technically precise.
```

### 4. Vendor Contract Negotiation Brief (Procurement / Legal Ops)

```text
# ROLE
Act as a Senior IT Procurement Strategist experienced in enterprise SaaS licensing negotiations.
# CONTEXT
Our 3-year analytics platform contract renews in 45 days. The vendor proposed a 14% price increase, while our active seat usage dropped by 10%.
# TASK
Build a negotiation playbook and counter-offer email based on our current contract terms: [Paste contract summary].
# CONSTRAINTS & RULES
- Anchor the counter-offer on flat renewal pricing with a 15% seat reduction flexibility clause.
- Identify 3 non-monetary concessions (e.g., training credits, extended SLA) to request if price holds firm.
- Keep the email under 180 words.
# OUTPUT FORMAT
Part 1: Negotiation Leverage Points (bullets). Part 2: Ready-to-send email draft.
# TONE
Firm, collaborative, and commercially savvy.
```

### 5. Curriculum Design for Youth Education (Instructional Design)

```text
# ROLE
Act as an Elementary Literacy Specialist experienced in bilingual phonetic instruction.
# CONTEXT
I am teaching a 9-year-old child who speaks Telugu fluently at home how to read and write basic Telugu script from scratch over 30 days.
# TASK
Design a structured 4-week daily learning schedule using 15-minute daily sessions.
# CONSTRAINTS & RULES
- Group letters by visual similarity and sound frequency rather than traditional alphabetical order.
- Include one tactile or game-based mini-activity per session to maintain attention.
- Avoid linguistic jargon; write instructions for a parent to follow easily.
# OUTPUT FORMAT
A 4-week grid broken down by Week -> Focus Letters -> Daily 15-Min Routine -> Weekend Milestone Check.
# TONE
Encouraging, structured, and practical.
```
