# Style & Voice Cloning (Linguistic Fingerprinting)

**Category:** `05-context-and-format` | **Source ID:** `6.5`

**When to use:** When you want AI to write in YOUR exact voice—or a specific publication's voice—without sounding generic or robotic. First extract the style fingerprint, then generate using that fingerprint.

## Template

```text
Step 1 — Linguistic Fingerprint Extraction:
Analyze the writing samples inside <samples> and extract a concise style guide covering:
- Sentence length & rhythm (short/punchy vs. complex/flowing)
- Vocabulary & register (conversational, academic, technical, plainspoken)
- Structural habits (use of rhetorical questions, metaphors, formatting, openings/closings)
- Anti-patterns (words or clichés this author NEVER uses)

Step 2 — Draft in Exact Voice:
Using ONLY the extracted style fingerprint, write a new [NEW_DELIVERABLE] about [NEW_TOPIC].

<samples>
[PASTE_2_TO_3_WRITING_SAMPLES_OF_THE_TARGET_VOICE]
</samples>
```

## Examples

### 1. Cloning Your Personal LinkedIn / Substack Writing Voice

```text
Step 1 — Linguistic Fingerprint Extraction: Analyze my 3 past LinkedIn posts inside <samples> and extract my exact sentence rhythm, hook style, vocabulary, and formatting habits.
Step 2 — Draft in Exact Voice: Using that exact fingerprint, write a 200-word post sharing lessons learned from migrating a 15-year-old legacy system without downtime.
<samples>
[Paste 3 of your own posts]
</samples>
```

### 2. Matching an Engineering Team's RFC Writing Culture

```text
Step 1 — Linguistic Fingerprint Extraction: Analyze the 2 approved Architecture RFCs inside <samples> to capture how our Principal Engineers frame trade-offs, brevity, and risk tables.
Step 2 — Draft in Exact Voice: Draft a new RFC proposing the adoption of OpenTelemetry across our Python and Go microservices.
<samples>
[Paste 2 internal RFCs]
</samples>
```

### 3. Comedy & Character Dialogue Voice Consistency

```text
Step 1 — Linguistic Fingerprint Extraction: Analyze the character dialogue snippets inside <samples> to map Character A's deadpan sarcasm, catchphrases, and sentence fragments vs. Character B's overly formal vocabulary.
Step 2 — Draft in Exact Voice: Write a 90-second scene where Character A and Character B argue over assembling flat-pack furniture.
<samples>
[Paste sample character lines]
</samples>
```

### 4. Brand Customer Support Tone Alignment

```text
Step 1 — Linguistic Fingerprint Extraction: Analyze the 4 top-rated customer support replies inside <samples> to extract our empathy patterns, greeting/sign-off style, and step-by-step troubleshooting clarity.
Step 2 — Draft in Exact Voice: Write a response to a customer whose annual renewal processed 2 days early and who wants a partial refund.
<samples>
[Paste 4 support replies]
</samples>
```

### 5. Executive Ghostwriting (CEO All-Hands Memo)

```text
Step 1 — Linguistic Fingerprint Extraction: Analyze the CEO's past 2 quarterly memos inside <samples> to capture their cadence, optimism-to-realism balance, and signature phrasing.
Step 2 — Draft in Exact Voice: Draft a 300-word memo announcing a strategic product pivot and reassuring teams about job stability.
<samples>
[Paste 2 CEO memos]
</samples>
```

---

**Pair with:** [Few-Shot](../01-foundations/few-shot.md) · [Skeleton-of-Thought](skeleton-of-thought.md) · [Reflexion](../03-verification-and-critique/reflexion.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
