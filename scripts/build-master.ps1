param(
    [switch]$IncludeCheatSheet
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$distDir  = Join-Path $repoRoot 'dist'
$outFile  = Join-Path $distDir 'master_prompting_library.txt'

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

$parts = New-Object 'System.Collections.Generic.List[string]'
$parts.Add("MASTER PROMPTING LIBRARY (21 FRAMEWORKS | 105 EXAMPLES)$nl$divider$nl" + "Generated: $(Get-Date -Format 'yyyy-MM-dd HH:mm')")

$frameworkCount = 0
$refCount = 0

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
    $parts.Add("$nl$divider$nl# SECTION: $sectionTitle$nl$divider")

    foreach ($file in $files) {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8).Trim()
        $parts.Add($content)
        $frameworkCount++
    }
}

$refPath = Join-Path $repoRoot 'reference'
if (Test-Path -LiteralPath $refPath) {
    $refFiles = New-Object 'System.Collections.Generic.List[System.IO.FileInfo]'
    foreach ($name in $referenceOrder) {
        $candidate = Join-Path $refPath $name
        if (Test-Path -LiteralPath $candidate) {
            $refFiles.Add((Get-Item -LiteralPath $candidate))
        }
    }
    # Include any newly added reference markdown files not listed above
    $extras = @(Get-ChildItem -LiteralPath $refPath -Filter '*.md' -File | Sort-Object Name | Where-Object {
        ($referenceOrder -notcontains $_.Name) -and ($IncludeCheatSheet -or $_.Name -ne 'cheat-sheet.md')
    })
    foreach ($ex in $extras) {
        $refFiles.Add($ex)
    }

    if ($refFiles.Count -gt 0) {
        $parts.Add("$nl$divider$nl# SECTION: REFERENCE$nl$divider")
        foreach ($file in $refFiles) {
            $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8).Trim()
            $parts.Add($content)
            $refCount++
        }
    }
}

if (-not (Test-Path -LiteralPath $distDir)) {
    New-Item -ItemType Directory -Path $distDir -Force | Out-Null
}

$finalText = ($parts -join "$nl$nl") + $nl
[System.IO.File]::WriteAllText($outFile, $finalText, $utf8NoBom)

$totalFiles = $frameworkCount + $refCount
Write-Host "Built $outFile ($frameworkCount frameworks + $refCount reference files = $totalFiles total)."
