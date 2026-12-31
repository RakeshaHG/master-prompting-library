$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$issues = New-Object 'System.Collections.Generic.List[string]'

$categoryFolders = @(
    '01-foundations',
    '02-reasoning',
    '03-verification-and-critique',
    '04-interactive-and-perspective',
    '05-context-and-format'
)

$mdFolders = New-Object 'System.Collections.Generic.List[string]'
$mdFolders.Add($repoRoot)
foreach ($cf in $categoryFolders) {
    $mdFolders.Add((Join-Path $repoRoot $cf))
}
$mdFolders.Add((Join-Path $repoRoot 'reference'))

$mdFiles = New-Object 'System.Collections.Generic.List[System.IO.FileInfo]'
foreach ($dir in $mdFolders) {
    if (Test-Path -LiteralPath $dir) {
        $items = @(Get-ChildItem -LiteralPath $dir -Filter '*.md' -File | Sort-Object Name)
        foreach ($item in $items) {
            $mdFiles.Add($item)
        }
    }
}

$readmePath = Join-Path $repoRoot 'README.md'
$readmeNorm = if (Test-Path -LiteralPath $readmePath) {
    [System.IO.File]::ReadAllText($readmePath, [System.Text.Encoding]::UTF8).Replace("`r`n", "`n").Replace("`r", "`n")
} else {
    $issues.Add('Missing README.md')
    ''
}

$csPath = Join-Path (Join-Path $repoRoot 'reference') 'cheat-sheet.md'
$csNorm = if (Test-Path -LiteralPath $csPath) {
    [System.IO.File]::ReadAllText($csPath, [System.Text.Encoding]::UTF8).Replace("`r`n", "`n").Replace("`r", "`n")
} else {
    $issues.Add('Missing reference/cheat-sheet.md')
    ''
}

$bannerPath = Join-Path (Join-Path $repoRoot 'assets') 'banner.svg'
if (-not (Test-Path -LiteralPath $bannerPath)) {
    $issues.Add('Missing assets/banner.svg')
}

$htmlTplPath = Join-Path (Join-Path $repoRoot 'scripts') 'prompt-library-template.html'
if (-not (Test-Path -LiteralPath $htmlTplPath)) {
    $issues.Add('Missing scripts/prompt-library-template.html')
} else {
    $htmlTpl = [System.IO.File]::ReadAllText($htmlTplPath, [System.Text.Encoding]::UTF8)
    if (-not $htmlTpl.Contains('__LIBRARY_DATA__')) {
        $issues.Add('scripts/prompt-library-template.html missing __LIBRARY_DATA__ token')
    }
}

$linkCount = 0
$jsonCount = 0
$xmlChecks = 0
$mermaidCount = 0
$frameworkCount = 0
$exampleCount = 0

foreach ($file in $mdFiles) {
    $relName = $file.FullName.Substring($repoRoot.Length).TrimStart('\', '/').Replace('\', '/')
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

    # 4. Balanced Mermaid code fences
    $fenceOpens = [regex]::Matches($normalized, '(?m)^```mermaid\s*$').Count
    if ($fenceOpens -gt 0) {
        $totalFences = [regex]::Matches($normalized, '(?m)^```').Count
        if (($totalFences % 2) -ne 0) {
            $issues.Add("Unclosed code fence (Mermaid) in ${relName}")
        }
        $mermaidCount += $fenceOpens
    }

    # 5. Validate Target Schema (JSON) blocks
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

    # 6. Validate standalone XML tag pairs in XML/voice-cloning files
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

    # 7. Core framework coverage & back-link checks
    $parentName = $file.Directory.Name
    if ($categoryFolders -contains $parentName) {
        $frameworkCount++
        $exampleCount += [regex]::Matches($normalized, '(?m)^###\s+\d+\.').Count

        if (-not $readmeNorm.Contains("($relName)")) {
            $issues.Add("Framework missing from README.md index: $relName")
        }
        if (-not $csNorm.Contains("(../$relName)")) {
            $issues.Add("Framework missing link in reference/cheat-sheet.md: $relName")
        }
        if (-not $normalized.Contains('(../README.md)')) {
            $issues.Add("Framework missing Back to Index link (../README.md): $relName")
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

Write-Host "Validation OK: $($mdFiles.Count) markdown files ($frameworkCount frameworks, $exampleCount examples), $linkCount links, $mermaidCount Mermaid diagrams, $jsonCount JSON schemas, $xmlChecks XML checks."
