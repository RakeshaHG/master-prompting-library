# Few-Shot (In-Context) Prompting

**Category:** `01-foundations` | **Source ID:** `3.2`

**When to use:** When exact formatting, subtle tone, classification rules, or custom transformations are hard to describe in prose but easy to show with examples.

## Template

```text
Convert [INPUT_TYPE] into [OUTPUT_TYPE] following the exact pattern in the examples below.

Example 1:
Input: [SAMPLE_INPUT_1]
Output: [SAMPLE_OUTPUT_1]

Example 2:
Input: [SAMPLE_INPUT_2]
Output: [SAMPLE_OUTPUT_2]

Example 3:
Input: [SAMPLE_INPUT_3]
Output: [SAMPLE_OUTPUT_3]

Now process this input:
Input: [ACTUAL_INPUT]
Output:
```

## Examples

### 1. Customer Feedback to Standardized Jira Tickets

```text
Convert raw customer feedback into standardized Jira ticket titles following the exact pattern below.

Example 1:
Input: "The export button spins forever when I select more than 500 rows."
Output: [BUG] [Export] Timeout occurs when exporting datasets exceeding 500 rows

Example 2:
Input: "It would be nice if I could filter invoices by payment status."
Output: [FEAT] [Billing] Add payment status filter to invoice list view

Example 3:
Input: "Your API docs still show v1 endpoints that return 404s."
Output: [DOCS] [API] Update deprecated v1 endpoint references to v2

Now process this input:
Input: "Every time I switch to dark mode on mobile, the header text disappears."
Output:
```

### 2. Unstructured Log Lines to Severity & Component Tags

```text
Classify application log entries into [SEVERITY | COMPONENT | ACTION_REQUIRED] following the examples.

Example 1:
Input: "2026-12-16 04:12:01 ConnectionPoolTimeout: HikariPool-1 - Connection is not available after 30000ms"
Output: [CRITICAL | Database-Pool | Page On-Call Immediately]

Example 2:
Input: "2026-12-16 04:14:22 WARN DeprecatedHeader: Client used X-Legacy-Auth; falling back to Bearer"
Output: [LOW | Auth-Gateway | Log for Quarterly Deprecation Report]

Example 3:
Input: "2026-12-16 04:15:09 ERROR StripeWebhookSignatureException: Invalid signature from IP 198.51.100.4"
Output: [HIGH | Billing-Webhook | Inspect Potential Spoofing or Secret Mismatch]

Now process this input:
Input: "2026-12-16 04:19:44 ERROR DiskSpaceException: /var/log/kafka partition at 98% capacity"
Output:
```

### 3. Technical Jargon to Executive Value Statements

```text
Rewrite engineering deliverables into business-outcome statements using the exact style below.

Example 1:
Input: "Migrated session store from PostgreSQL to Redis cluster."
Output: Reduced user login latency by 65% while cutting primary database CPU load in half.

Example 2:
Input: "Implemented automated contract testing in CI/CD pipelines."
Output: Prevented breaking API deployments before release, eliminating 4 hours of weekly rollback overhead.

Example 3:
Input: "Added composite B-tree indexes on the orders_created_at column."
Output: Accelerated monthly financial reporting queries from 12 minutes to under 8 seconds.

Now process this input:
Input: "Containerized the legacy PDF invoice generator with horizontal pod autoscaling."
Output:
```

### 4. Brand Voice Rewrite (Corporate to Punchy Micro-Copy)

```text
Rewrite stiff corporate UI micro-copy into warm, concise product copy matching these examples.

Example 1:
Input: "Your submission could not be processed due to an invalid email syntax."
Output: "Hmm, that doesn't look like a valid email. Mind checking for typos?"

Example 2:
Input: "You have currently not added any team members to this workspace."
Output: "It's quiet in here! Invite your team to start collaborating."

Example 3:
Input: "Your subscription payment has failed. Please update billing credentials to avoid service interruption."
Output: "We couldn't process your card. Update your payment details to keep your workspace running smoothly."

Now process this input:
Input: "The file you are attempting to upload exceeds the maximum permissible size of 25 megabytes."
Output:
```

### 5. Natural Language to SQL WHERE Clauses

```text
Convert plain-English filter requests into safe, parameterized PostgreSQL WHERE clauses matching these patterns.

Example 1:
Input: "Active enterprise users who signed up this year"
Output: WHERE status = 'active' AND plan_tier = 'enterprise' AND created_at >= '2026-01-01'

Example 2:
Input: "Orders over $500 that haven't shipped yet"
Output: WHERE total_cents > 50000 AND shipped_at IS NULL AND cancelled_at IS NULL

Example 3:
Input: "Customers in New York or New Jersey with verified emails"
Output: WHERE state IN ('NY', 'NJ') AND email_verified_at IS NOT NULL

Now process this input:
Input: "Trial accounts expiring in the next 7 days that have logged in at least once"
Output:
```

---

**Pair with:** [Schema-First Extraction](../05-context-and-format/schema-first-extraction.md) · [Style & Voice Cloning](../05-context-and-format/style-and-voice-cloning.md)

[← Back to Index](../README.md) · [Selection Matrix](../reference/selection-matrix.md) · [Cheat Sheet](../reference/cheat-sheet.md)
