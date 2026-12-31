param(
    [string]$OutputPath = ''
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$tplFile  = Join-Path $PSScriptRoot 'prompt-library-template.html'
if (-not (Test-Path -LiteralPath $tplFile)) {
    throw "HTML template not found: $tplFile"
}

if ([string]::IsNullOrWhiteSpace($OutputPath)) {
    $outFile = Join-Path (Join-Path $repoRoot 'dist') 'prompt-library.html'
} elseif ([System.IO.Path]::IsPathRooted($OutputPath)) {
    $outFile = $OutputPath
} else {
    $outFile = Join-Path $repoRoot $OutputPath
}

$outDir = Split-Path -Parent $outFile
if (-not (Test-Path -LiteralPath $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

function Normalize-RelPath([string]$BaseRelDir, [string]$Target) {
    $combined = if ([string]::IsNullOrEmpty($BaseRelDir)) { $Target } else { "$BaseRelDir/$Target" }
    $parts = $combined.Replace('\', '/').Split('/')
    $stack = New-Object 'System.Collections.Generic.List[string]'
    foreach ($p in $parts) {
        if ($p -eq '' -or $p -eq '.') { continue }
        if ($p -eq '..') {
            if ($stack.Count -gt 0) { $stack.RemoveAt($stack.Count - 1) }
        } else {
            $stack.Add($p)
        }
    }
    return ($stack -join '/')
}

$categoryDefs = @(
    @{ id = '01-foundations';                 label = 'Foundations' },
    @{ id = '02-reasoning';                   label = 'Reasoning' },
    @{ id = '03-verification-and-critique';   label = 'Verification' },
    @{ id = '04-interactive-and-perspective'; label = 'Interactive' },
    @{ id = '05-context-and-format';          label = 'Context & Format' }
)

$categoriesOut = New-Object 'System.Collections.Generic.List[object]'
$frameworksOut = New-Object 'System.Collections.Generic.List[object]'
$totalExamples = 0

foreach ($cat in $categoryDefs) {
    $folderPath = Join-Path $repoRoot $cat.id
    if (-not (Test-Path -LiteralPath $folderPath)) { continue }
    $files = @(Get-ChildItem -LiteralPath $folderPath -Filter '*.md' -File | Sort-Object Name)
    if ($files.Count -eq 0) { continue }

    $categoriesOut.Add(@{
        id    = $cat.id
        label = $cat.label
        count = $files.Count
    })

    foreach ($file in $files) {
        $text = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        $norm = $text.Replace("`r`n", "`n").Replace("`r", "`n")
        $relPath = "$($cat.id)/$($file.Name)"

        $title = $file.BaseName
        if ($norm -match '(?m)^#\s+(.+)$') {
            $title = $Matches[1].Trim()
        }

        $sourceId = 'custom'
        if ($norm -match '\*\*Source ID:\*\*\s*`([^`]+)`') {
            $sourceId = $Matches[1].Trim()
        }

        $when = ''
        if ($norm -match '(?m)^\*\*When to use:\*\*\s*(.+)$') {
            $when = $Matches[1].Trim()
            $when = [regex]::Replace($when, '\[([^\]]+)\]\([^)]+\)', '$1')
        }

        $templateText = ''
        $tplMatch = [regex]::Match($norm, '(?s)## Template\n+(`{3,4})text\n(.*?)\n\1')
        if ($tplMatch.Success) {
            $templateText = $tplMatch.Groups[2].Value
        }

        $examplesList = New-Object 'System.Collections.Generic.List[object]'
        $exBlock = ''
        if ($norm -match '(?s)## Examples\n+(.*?)(?:\n---\n|\z)') {
            $exBlock = $Matches[1]
        }
        $exMatches = [regex]::Matches($exBlock, '(?s)###\s+(\d+)\.\s+([^\n]+)\n+(`{3,4})text\n(.*?)\n\3')
        foreach ($em in $exMatches) {
            $examplesList.Add(@{
                num   = $em.Groups[1].Value.Trim()
                title = $em.Groups[2].Value.Trim()
                body  = $em.Groups[4].Value
            })
            $totalExamples++
        }

        $pairList = New-Object 'System.Collections.Generic.List[object]'
        if ($norm -match '(?m)^\*\*Pair with:\*\*\s*(.+)$') {
            $pairMatches = [regex]::Matches($Matches[1], '\[([^\]]+)\]\(([^)]+\.md)\)')
            foreach ($pm in $pairMatches) {
                $pairList.Add(@{
                    title = $pm.Groups[1].Value.Trim()
                    path  = (Normalize-RelPath -BaseRelDir $cat.id -Target $pm.Groups[2].Value.Trim())
                })
            }
        }

        $frameworksOut.Add(@{
            path          = $relPath
            category      = $cat.id
            categoryLabel = $cat.label
            sourceId      = $sourceId
            title         = $title
            when          = $when
            template      = $templateText
            examples      = $examplesList.ToArray()
            pairWith      = $pairList.ToArray()
        })
    }
}

$cheatOut = New-Object 'System.Collections.Generic.List[object]'
$formulasOut = New-Object 'System.Collections.Generic.List[string]'
$csPath = Join-Path (Join-Path $repoRoot 'reference') 'cheat-sheet.md'
if (Test-Path -LiteralPath $csPath) {
    $csNorm = [System.IO.File]::ReadAllText($csPath, [System.Text.Encoding]::UTF8).Replace("`r`n", "`n").Replace("`r", "`n")
    $csMatches = [regex]::Matches($csNorm, '(?s)###\s+(\d+)\.\s+\[([^\]]+)\]\(([^)]+\.md)\)\s+\*\(([^)]+)\)\*\n+```text\n(.*?)\n```')
    foreach ($cm in $csMatches) {
        $cheatOut.Add(@{
            num      = $cm.Groups[1].Value.Trim()
            title    = $cm.Groups[2].Value.Trim()
            path     = (Normalize-RelPath -BaseRelDir 'reference' -Target $cm.Groups[3].Value.Trim())
            use      = $cm.Groups[4].Value.Trim()
            template = $cm.Groups[5].Value.Trim()
        })
    }
    if ($csNorm -match '(?s)## Power Stacking Formulas\n+(.*)$') {
        $fLines = $Matches[1].Split("`n")
        foreach ($fl in $fLines) {
            if ($fl -match '^\*\s+(.+)$') {
                $formulasOut.Add($Matches[1].Trim())
            }
        }
    }
}

function Parse-MdTable([string]$NormText, [string]$Title) {
    $lines = $NormText.Split("`n")
    $headers = @()
    $rows = New-Object 'System.Collections.Generic.List[object]'
    $inTable = $false
    foreach ($ln in $lines) {
        $t = $ln.Trim()
        if ($t -match '^\|(.+)\|$') {
            $cells = @($Matches[1].Split('|') | ForEach-Object { $_.Trim() })
            if (-not $inTable) {
                $headers = $cells
                $inTable = $true
            } elseif ($t -match '^\|[\s:\-\|]+\|$') {
                continue
            } else {
                $rows.Add($cells)
            }
        } elseif ($inTable) {
            break
        }
    }
    return @{
        kind    = 'table'
        title   = $Title
        headers = $headers
        rows    = $rows.ToArray()
    }
}

$refsOut = New-Object 'System.Collections.Generic.List[object]'

$selPath = Join-Path (Join-Path $repoRoot 'reference') 'selection-matrix.md'
if (Test-Path -LiteralPath $selPath) {
    $selNorm = [System.IO.File]::ReadAllText($selPath, [System.Text.Encoding]::UTF8).Replace("`r`n", "`n").Replace("`r", "`n")
    $refsOut.Add((Parse-MdTable -NormText $selNorm -Title 'Quick-Reference Selection Matrix'))
}

$recPath = Join-Path (Join-Path $repoRoot 'reference') 'combination-recipes.md'
if (Test-Path -LiteralPath $recPath) {
    $recNorm = [System.IO.File]::ReadAllText($recPath, [System.Text.Encoding]::UTF8).Replace("`r`n", "`n").Replace("`r", "`n")
    $recItems = New-Object 'System.Collections.Generic.List[object]'
    $recMatches = [regex]::Matches($recNorm, '(?s)###\s+([^\n]+)\n+-\s+\*\*Formula:\*\*\s+([^\n]+)\n+-\s+\*\*Best for:\*\*\s+([^\n]+)')
    foreach ($rm in $recMatches) {
        $recItems.Add(@{
            title   = $rm.Groups[1].Value.Trim()
            formula = $rm.Groups[2].Value.Trim()
            bestFor = $rm.Groups[3].Value.Trim()
        })
    }
    $refsOut.Add(@{
        kind  = 'recipes'
        title = 'High-Power Combination Recipes'
        items = $recItems.ToArray()
    })
}

$trbPath = Join-Path (Join-Path $repoRoot 'reference') 'troubleshooting-guide.md'
if (Test-Path -LiteralPath $trbPath) {
    $trbNorm = [System.IO.File]::ReadAllText($trbPath, [System.Text.Encoding]::UTF8).Replace("`r`n", "`n").Replace("`r", "`n")
    $refsOut.Add((Parse-MdTable -NormText $trbNorm -Title 'Prompt Debugging & Troubleshooting Guide'))
}

$payload = @{
    frameworkCount = $frameworksOut.Count
    exampleCount   = $totalExamples
    categories     = $categoriesOut.ToArray()
    frameworks     = $frameworksOut.ToArray()
    cheatSheet     = $cheatOut.ToArray()
    formulas       = $formulasOut.ToArray()
    references     = $refsOut.ToArray()
}

$json = $payload | ConvertTo-Json -Depth 10 -Compress
$safeJson = $json.Replace('</', '<\/').Replace([string][char]0x2028, '\u2028').Replace([string][char]0x2029, '\u2029')

$htmlTemplate = [System.IO.File]::ReadAllText($tplFile, [System.Text.Encoding]::UTF8)
if (-not $htmlTemplate.Contains('__LIBRARY_DATA__')) {
    throw 'Template missing __LIBRARY_DATA__ placeholder token.'
}
$finalHtml = $htmlTemplate.Replace('__LIBRARY_DATA__', $safeJson)

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($outFile, $finalHtml, $utf8NoBom)

Write-Host "Built $outFile ($($frameworksOut.Count) frameworks, $totalExamples examples, $($cheatOut.Count) micro-templates)."
