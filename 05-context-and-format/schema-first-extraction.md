# Schema-First Structured Extraction

**Category:** `05-context-and-format` | **Source ID:** `6.2`

**When to use:** Turning messy emails, transcripts, receipts, or notes into clean JSON, CSV, or database-ready tables.

## Template

```text
Extract structured entities from the unstructured text below and map them strictly to this schema.

Target Schema (JSON):
{
  "[FIELD_1]": "string | required",
  "[FIELD_2]": "number | null if missing",
  "[FIELD_3]": ["array of strings"],
  "[FIELD_4]": "enum: OPTION_A | OPTION_B | OPTION_C"
}

Extraction Rules:
- Normalize all dates to ISO-8601 (YYYY-MM-DD).
- Do not invent values; use null when absent.
- Output valid JSON only, with no surrounding markdown commentary.

Unstructured Text:
"""
[PASTE_MESSY_TEXT]
"""
```

## Examples

### 1. Meeting Transcript to Action-Item JSON

```text
Extract action items from the meeting transcript below and map them strictly to this schema.
Target Schema (JSON):
[
  {
    "task": "string",
    "owner": "string | null",
    "due_date": "YYYY-MM-DD | null",
    "priority": "High | Medium | Low"
  }
]
Extraction Rules:
- Normalize relative dates (e.g., "next Friday") using the meeting date 2026-12-16.
- Output valid JSON only.
Unstructured Text:
"""
[Paste transcript]
"""
```

### 2. Commercial Invoice / Receipt OCR Text to ERP JSON

```text
Extract line items and totals from the raw receipt text below into this exact schema.
Target Schema (JSON):
{
  "vendor_name": "string",
  "invoice_number": "string | null",
  "invoice_date": "YYYY-MM-DD | null",
  "currency": "ISO-4217 code (e.g. USD)",
  "line_items": [
    { "description": "string", "quantity": "number", "unit_price": "number", "line_total": "number" }
  ],
  "tax_amount": "number | null",
  "grand_total": "number"
}
Extraction Rules:
- Strip currency symbols from numbers. Output valid JSON only.
Unstructured Text:
"""
[Paste raw OCR invoice text]
"""
```

### 3. Candidate Resume to Structured ATS Profile

```text
Parse the candidate resume text below into this strict JSON schema.
Target Schema (JSON):
{
  "full_name": "string",
  "email": "string | null",
  "years_experience_total": "number",
  "primary_skills": ["array of normalized skill strings"],
  "roles": [
    { "title": "string", "company": "string", "start_year": "number", "end_year": "number | null" }
  ],
  "highest_degree": "string | null"
}
Extraction Rules:
- Do not infer skills not explicitly listed in the resume. Output valid JSON only.
Unstructured Text:
"""
[Paste resume text]
"""
```

### 4. Clinical Intake Note to Structured FHIR-Style Summary

```text
Extract clinical entities from the patient intake note below into this JSON schema.
Target Schema (JSON):
{
  "chief_complaint": "string",
  "symptom_duration_days": "number | null",
  "reported_medications": ["array of strings"],
  "allergies": ["array of strings"],
  "red_flag_symptoms_present": "boolean"
}
Extraction Rules:
- Use null if duration is not stated. Output valid JSON only.
Unstructured Text:
"""
[Paste clinical intake note]
"""
```

### 5. Real Estate Listing Description to Property Filter JSON

```text
Extract property attributes from the listing blurb below into this JSON schema.
Target Schema (JSON):
{
  "price_usd": "number | null",
  "bedrooms": "number | null",
  "bathrooms": "number | null",
  "sqft": "number | null",
  "property_type": "SingleFamily | Condo | Townhouse | MultiFamily | Unknown",
  "hoa_monthly_usd": "number | null",
  "key_upgrades": ["array of strings"]
}
Extraction Rules:
- Convert half-baths as .5 (e.g., 2.5). Output valid JSON only.
Unstructured Text:
"""
[Paste property listing text]
"""
```

---

**Pair with:** [Few-Shot](../01-foundations/few-shot.md) · [Chain-of-Verification](../03-verification-and-critique/chain-of-verification.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
