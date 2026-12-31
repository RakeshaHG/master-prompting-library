param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('01-foundations', '02-reasoning', '03-verification-and-critique', '04-interactive-and-perspective', '05-context-and-format')]
    [string]$Category,

    [Parameter(Mandatory = $true)]
    [string]$Slug,

    [Parameter(Mandatory = $true)]
    [string]$Title,

    [Parameter(Mandatory = $true)]
    [string]$WhenToUse,

    [string]$SourceId = 'custom'
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$cleanSlug = $Slug.ToLowerInvariant() -replace '[^a-z0-9]+', '-'
$cleanSlug = $cleanSlug.Trim('-')
if ([string]::IsNullOrWhiteSpace($cleanSlug)) {
    throw "Slug '$Slug' produced an empty filename."
}

$targetDir = Join-Path $repoRoot $Category
if (-not (Test-Path -LiteralPath $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

$targetFile = Join-Path $targetDir "$cleanSlug.md"
if (Test-Path -LiteralPath $targetFile) {
    throw "File already exists: $targetFile"
}

$content = @"
# $Title

**Category:** ``$Category`` | **Source ID:** ``$SourceId``

**When to use:** $WhenToUse

## Template

``````text
[ROLE_OR_CONTEXT]

[CORE_TASK_WITH_CONSTRAINTS]

Input:
[PASTE_INPUT_DATA]
``````

## Examples

### 1. Example One

``````text
[Add worked example 1 here]
``````

### 2. Example Two

``````text
[Add worked example 2 here]
``````

### 3. Example Three

``````text
[Add worked example 3 here]
``````

### 4. Example Four

``````text
[Add worked example 4 here]
``````

### 5. Example Five

``````text
[Add worked example 5 here]
``````

---

**Pair with:** [CO-STAR](../01-foundations/co-star.md)

[Back to Index](../README.md) | [Selection Matrix](../reference/selection-matrix.md) | [Cheat Sheet](../reference/cheat-sheet.md)
"@

$normalized = $content.Replace("`r`n", "`n").TrimEnd() + "`n"
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($targetFile, $normalized, $utf8NoBom)

Write-Host "Created $targetFile"
Write-Host "Next steps (so validate-library.ps1 passes):"
Write-Host "  1. Add a link to '$Category/$cleanSlug.md' in README.md."
Write-Host "  2. Add a numbered micro-template linked to '../$Category/$cleanSlug.md' in reference/cheat-sheet.md."
Write-Host "  3. Replace the stub examples and run .\scripts\validate-library.ps1."
