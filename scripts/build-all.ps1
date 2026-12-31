param(
    [switch]$SkipValidation,
    [switch]$SkipTimestamp,
    [switch]$OpenHtml
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$distDir  = Join-Path $repoRoot 'dist'
$sw = [System.Diagnostics.Stopwatch]::StartNew()

Push-Location $repoRoot
try {
    if (-not $SkipValidation) {
        Write-Host '[1/6] Validating library...'
        $global:LASTEXITCODE = 0
        & (Join-Path $PSScriptRoot 'validate-library.ps1')
        if ($LASTEXITCODE -ne 0) {
            throw 'Validation failed. Fix the reported issue(s) and re-run build-all.ps1.'
        }
    } else {
        Write-Host '[1/6] Skipping validation (-SkipValidation).'
    }

    Write-Host '[2/6] Building core master bundle...'
    $global:LASTEXITCODE = 0
    if ($SkipTimestamp) {
        & (Join-Path $PSScriptRoot 'build-master.ps1') -SkipTimestamp
    } else {
        & (Join-Path $PSScriptRoot 'build-master.ps1')
    }
    if ($LASTEXITCODE -ne 0) { throw 'build-master.ps1 (core) failed.' }

    Write-Host '[3/6] Building full master bundle (with cheat sheet)...'
    $global:LASTEXITCODE = 0
    $fullOut = Join-Path $distDir 'master_prompting_library_full.txt'
    if ($SkipTimestamp) {
        & (Join-Path $PSScriptRoot 'build-master.ps1') -IncludeCheatSheet -SkipTimestamp -OutputPath $fullOut
    } else {
        & (Join-Path $PSScriptRoot 'build-master.ps1') -IncludeCheatSheet -OutputPath $fullOut
    }
    if ($LASTEXITCODE -ne 0) { throw 'build-master.ps1 (full) failed.' }

    Write-Host '[4/6] Building standalone plain-text cheat sheet...'
    $global:LASTEXITCODE = 0
    & (Join-Path $PSScriptRoot 'build-cheat-sheet.ps1')
    if ($LASTEXITCODE -ne 0) { throw 'build-cheat-sheet.ps1 failed.' }

    Write-Host '[5/6] Building offline HTML Prompt Builder...'
    $global:LASTEXITCODE = 0
    & (Join-Path $PSScriptRoot 'build-html.ps1')
    if ($LASTEXITCODE -ne 0) { throw 'build-html.ps1 failed.' }

    Write-Host '[6/6] Syncing web workbench library.json...'
    $global:LASTEXITCODE = 0
    & (Join-Path $PSScriptRoot 'sync-web-library.ps1')
    if ($LASTEXITCODE -ne 0) { throw 'sync-web-library.ps1 failed.' }

    $sw.Stop()
    $elapsed = [Math]::Round($sw.Elapsed.TotalSeconds, 2)
    Write-Host ''
    Write-Host "Build complete in ${elapsed}s:"

    $outputs = @(
        'master_prompting_library.txt',
        'master_prompting_library_full.txt',
        'prompting_cheat_sheet.txt',
        'prompt-library.html'
    )
    foreach ($name in $outputs) {
        $p = Join-Path $distDir $name
        if (-not (Test-Path -LiteralPath $p)) {
            throw "Expected output file missing: $p"
        }
        $kb = [Math]::Round((Get-Item -LiteralPath $p).Length / 1KB, 1)
        Write-Host ("  - dist\{0} ({1} KB)" -f $name, $kb)
    }

    $webLib = [IO.Path]::Combine([string[]]@($repoRoot, 'web', 'src', 'data', 'library.json'))
    if (-not (Test-Path -LiteralPath $webLib)) {
        throw "Expected output file missing: $webLib"
    }
    $webKb = [Math]::Round((Get-Item -LiteralPath $webLib).Length / 1KB, 1)
    Write-Host ("  - web\src\data\library.json ({0} KB)" -f $webKb)

    if ($OpenHtml) {
        $htmlPath = Join-Path $distDir 'prompt-library.html'
        Start-Process -FilePath $htmlPath
    }
}
finally {
    Pop-Location
}
