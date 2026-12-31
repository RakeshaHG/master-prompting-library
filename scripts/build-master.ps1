param(
    [switch]$IncludeCheatSheet,
    [string]$OutputPath = '',
    [switch]$SkipTimestamp
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
if ([string]::IsNullOrWhiteSpace($OutputPath)) {
    $outFile = Join-Path (Join-Path $repoRoot 'dist') 'master_prompting_library.txt'
} elseif ([System.IO.Path]::IsPathRooted($OutputPath)) {
    $outFile = $OutputPath
} else {
    $outFile = Join-Path $repoRoot $OutputPath
}

$outDir = Split-Path -Parent $outFile

$frameworkFolders = @(
    '01-foundations',
    '02-reasoning',
    '03-verification-and-critique',
    '04-interactive-and-perspective',
    '05-context-and-format'
)

$referenceOrder = @(
    'selection-matrix.md',
    'combination-recipes.md',
    'troubleshooting-guide.md'
)
if ($IncludeCheatSheet) {
    $referenceOrder += 'cheat-sheet.md'
}

$nl = [Environment]::NewLine
$divider = '=' * 72
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$frameworkSections = New-Object 'System.Collections.Generic.List[string]'
$frameworkCount = 0
$exampleCount = 0

foreach ($folder in $frameworkFolders) {
    $folderPath = Join-Path $repoRoot $folder
    if (-not (Test-Path -LiteralPath $folderPath)) {
        continue
    }

    $files = @(Get-ChildItem -LiteralPath $folderPath -Filter '*.md' -File | Sort-Object Name)
    if ($files.Count -eq 0) {
        continue
    }

    $sectionTitle = $folder.ToUpperInvariant()
    $frameworkSections.Add("$nl$divider$nl# SECTION: $sectionTitle$nl$divider")

    foreach ($file in $files) {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8).Trim()
        $frameworkSections.Add($content)
        $frameworkCount++
        $exampleMatches = [regex]::Matches($content, '(?m)^###\s+\d+\.')
        $exampleCount += $exampleMatches.Count
    }
}

$refSections = New-Object 'System.Collections.Generic.List[string]'
$refCount = 0

$refPath = Join-Path $repoRoot 'reference'
if (Test-Path -LiteralPath $refPath) {
    $refFiles = New-Object 'System.Collections.Generic.List[System.IO.FileInfo]'
    foreach ($name in $referenceOrder) {
        $candidate = Join-Path $refPath $name
        if (Test-Path -LiteralPath $candidate) {
            $refFiles.Add((Get-Item -LiteralPath $candidate))
        }
    }
    $extras = @(Get-ChildItem -LiteralPath $refPath -Filter '*.md' -File | Sort-Object Name | Where-Object {
        ($referenceOrder -notcontains $_.Name) -and ($IncludeCheatSheet -or $_.Name -ne 'cheat-sheet.md')
    })
    foreach ($ex in $extras) {
        $refFiles.Add($ex)
    }

    if ($refFiles.Count -gt 0) {
        $refSections.Add("$nl$divider$nl# SECTION: REFERENCE$nl$divider")
        foreach ($file in $refFiles) {
            $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8).Trim()
            $refSections.Add($content)
            $refCount++
        }
    }
}

$header = "MASTER PROMPTING LIBRARY ($frameworkCount FRAMEWORKS | $exampleCount EXAMPLES)$nl$divider"
if (-not $SkipTimestamp) {
    $header += "$nl" + "Generated: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

$parts = New-Object 'System.Collections.Generic.List[string]'
$parts.Add($header)
foreach ($item in $frameworkSections) { $parts.Add($item) }
foreach ($item in $refSections) { $parts.Add($item) }

if (-not (Test-Path -LiteralPath $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

$finalText = ($parts -join "$nl$nl") + $nl
[System.IO.File]::WriteAllText($outFile, $finalText, $utf8NoBom)

$totalFiles = $frameworkCount + $refCount
Write-Host "Built $outFile ($frameworkCount frameworks, $exampleCount examples, $refCount reference files = $totalFiles total)."
