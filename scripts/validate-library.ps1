$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$issues = New-Object 'System.Collections.Generic.List[string]'

$mdFolders = @(
    $repoRoot,
    (Join-Path $repoRoot '01-foundations'),
    (Join-Path $repoRoot '02-reasoning'),
    (Join-Path $repoRoot '03-verification-and-critique'),
    (Join-Path $repoRoot '04-interactive-and-perspective'),
    (Join-Path $repoRoot '05-context-and-format'),
    (Join-Path $repoRoot 'reference')
)

$mdFiles = New-Object 'System.Collections.Generic.List[System.IO.FileInfo]'
foreach ($dir in $mdFolders) {
    if (Test-Path -LiteralPath $dir) {
        $items = @(Get-ChildItem -LiteralPath $dir -Filter '*.md' -File | Sort-Object Name)
        foreach ($item in $items) {
            $mdFiles.Add($item)
        }
    }
}

$linkCount = 0
$jsonCount = 0
$xmlChecks = 0

foreach ($file in $mdFiles) {
    $relName = $file.FullName.Substring($repoRoot.Length).TrimStart('\', '/')
    $text = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $normalized = $text.Replace("`r`n", "`n").Replace("`r", "`n")

    # 1. Trailing whitespace check
    $lines = $normalized.Split("`n")
    for ($i = 0; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -match '[ \t]+$') {
            $issues.Add("Trailing whitespace in ${relName} line $($i + 1)")
        }
    }

    # 2. Double/triple blank line check (3+ consecutive newlines)
    if ($normalized.Contains("`n`n`n")) {
        $issues.Add("Multiple consecutive blank lines in ${relName}")
    }

    # 3. Relative Markdown .md link resolution
    $linkMatches = [regex]::Matches($normalized, '\]\(([^)#]+\.md)\)')
    foreach ($m in $linkMatches) {
        $target = $m.Groups[1].Value
        if ($target -match '^https?://') {
            continue
        }
        $resolved = [System.IO.Path]::GetFullPath((Join-Path $file.DirectoryName $target))
        if (-not (Test-Path -LiteralPath $resolved)) {
            $issues.Add("Broken link in ${relName}: $target")
        }
        $linkCount++
    }

    # 4. Validate Target Schema (JSON) blocks
    if ($file.Name -eq 'schema-first-extraction.md') {
        $jsonMatches = [regex]::Matches($normalized, '(?s)Target Schema \(JSON\):\n(\{.*?\n\}|\[.*?\n\])')
        if ($jsonMatches.Count -eq 0) {
            $issues.Add("No Target Schema (JSON) blocks found in ${relName}")
        }
        foreach ($jm in $jsonMatches) {
            $rawJson = $jm.Groups[1].Value
            try {
                $null = $rawJson | ConvertFrom-Json
                $jsonCount++
            } catch {
                $issues.Add("Invalid JSON schema in ${relName}: $($_.Exception.Message)")
            }
        }
    }

    # 5. Validate standalone XML tag pairs in XML/voice-cloning files
    if ($file.Name -in @('xml-context-grounding.md', 'style-and-voice-cloning.md')) {
        $tags = @('instructions', 'rules', 'context', 'samples')
        foreach ($tag in $tags) {
            $opens = [regex]::Matches($normalized, "(?m)^<$tag>$").Count
            $closes = [regex]::Matches($normalized, "(?m)^</$tag>$").Count
            if ($opens -ne $closes) {
                $issues.Add("Unbalanced XML <$tag> tags in ${relName}: open=$opens close=$closes")
            }
            $xmlChecks++
        }
    }
}

if ($issues.Count -gt 0) {
    Write-Host "Validation FAILED with $($issues.Count) issue(s):"
    foreach ($issue in $issues) {
        Write-Host "  - $issue"
    }
    exit 1
}

Write-Host "Validation OK: $($mdFiles.Count) markdown files, $linkCount links, $jsonCount JSON schemas, $xmlChecks XML tag checks."
