param(
    [string]$OutputPath = ''
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$inFile   = Join-Path (Join-Path $repoRoot 'reference') 'cheat-sheet.md'
if (-not (Test-Path -LiteralPath $inFile)) {
    throw "Source file not found: $inFile"
}

if ([string]::IsNullOrWhiteSpace($OutputPath)) {
    $outFile = Join-Path (Join-Path $repoRoot 'dist') 'prompting_cheat_sheet.txt'
} elseif ([System.IO.Path]::IsPathRooted($OutputPath)) {
    $outFile = $OutputPath
} else {
    $outFile = Join-Path $repoRoot $OutputPath
}

$outDir = Split-Path -Parent $outFile
if (-not (Test-Path -LiteralPath $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

function Strip-MdInline([string]$Line) {
    $s = [regex]::Replace($Line, '\[([^\]]+)\]\([^)]+\)', '$1')
    $s = $s.Replace('**', '').Replace('*', '').Replace('`', '')
    return $s.TrimEnd()
}

function Wrap-Text([string]$Text, [int]$Width, [string]$Indent) {
    $result = New-Object 'System.Collections.Generic.List[string]'
    $words = $Text.Trim() -split '\s+'
    if ($words.Count -eq 0 -or ($words.Count -eq 1 -and [string]::IsNullOrEmpty($words[0]))) {
        return $result
    }
    $current = $Indent + $words[0]
    for ($i = 1; $i -lt $words.Count; $i++) {
        $next = $words[$i]
        if (($current.Length + 1 + $next.Length) -le $Width) {
            $current = $current + ' ' + $next
        } else {
            $result.Add($current)
            $current = $Indent + $next
        }
    }
    $result.Add($current)
    return $result
}

$raw = [System.IO.File]::ReadAllText($inFile, [System.Text.Encoding]::UTF8)
$rawLines = $raw.Replace("`r`n", "`n").Replace("`r", "`n").Split("`n")

$bar = '=' * 76
$sub = '-' * 76
$out = New-Object 'System.Collections.Generic.List[string]'

$inCode = $false
$itemCount = 0
foreach ($line in $rawLines) {
    if ($line -match '^###\s+(\d+)\.') { $itemCount++ }
}

$out.Add($bar)
$out.Add("1-PAGE PROMPTING CHEAT SHEET ($itemCount FRAMEWORKS & MICRO-TEMPLATES)")
$out.Add($bar)
$out.Add('Copy any micro-template below and replace the [BRACKETED_VARIABLES].')
$out.Add('')

$skipIntro = $true
foreach ($line in $rawLines) {
    $trimmed = $line.Trim()

    if ($skipIntro) {
        if ($trimmed -match '^###\s+') {
            $skipIntro = $false
        } else {
            continue
        }
    }

    if ($trimmed -match '^```') {
        $inCode = -not $inCode
        continue
    }

    if ($inCode) {
        foreach ($wrapped in (Wrap-Text -Text $trimmed -Width 76 -Indent '    ')) {
            $out.Add($wrapped)
        }
        continue
    }

    if ($trimmed -match '^###\s+(.+)$') {
        $heading = Strip-MdInline $Matches[1]
        $out.Add($heading)
        continue
    }

    if ($trimmed -match '^##\s+(.+)$') {
        $sec = (Strip-MdInline $Matches[1]).ToUpperInvariant()
        $out.Add('')
        $out.Add($sub)
        $out.Add($sec)
        $out.Add($sub)
        continue
    }

    if ($trimmed -match '^\*\s+(.+)$') {
        $bullet = Strip-MdInline $Matches[1]
        $out.Add("* $bullet")
        continue
    }

    if ($trimmed -eq '') {
        if ($out.Count -gt 0 -and $out[$out.Count - 1] -ne '') {
            $out.Add('')
        }
    } else {
        $out.Add((Strip-MdInline $trimmed))
    }
}

while ($out.Count -gt 0 -and $out[$out.Count - 1] -eq '') {
    $out.RemoveAt($out.Count - 1)
}
$out.Add($bar)

$nl = [Environment]::NewLine
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($outFile, (($out -join $nl) + $nl), $utf8NoBom)

Write-Host "Built $outFile ($itemCount micro-templates, plain text UTF-8 no BOM)."
