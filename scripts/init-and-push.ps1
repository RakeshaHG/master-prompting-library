param(
    [string]$RemoteUrl = 'https://github.com/RakeshaHG/master-prompting-library.git',
    [string]$Tag = 'v1.0',
    [switch]$SkipPush
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
Push-Location $repoRoot

try {
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
        throw 'Git is not installed or not on PATH. Install Git for Windows and retry.'
    }

    # Validate markdown links, JSON schemas, XML tags, and formatting
    & (Join-Path $PSScriptRoot 'validate-library.ps1')
    if ($LASTEXITCODE -ne 0) { throw 'validate-library.ps1 failed.' }

    # Verify the master build runs cleanly and dist/ stays ignored by .gitignore
    & (Join-Path $PSScriptRoot 'build-master.ps1')

    if (-not (Test-Path -LiteralPath (Join-Path $repoRoot '.git'))) {
        git init
        if ($LASTEXITCODE -ne 0) { throw 'git init failed.' }
    }

    git add .
    if ($LASTEXITCODE -ne 0) { throw 'git add failed.' }

    $staged = @(git diff --cached --name-only)
    $distLeaks = @($staged | Where-Object { $_ -like 'dist/*' -or $_ -eq 'dist' })
    if ($distLeaks.Count -gt 0) {
        throw ("Aborting: dist/ files were staged: " + ($distLeaks -join ', ') + ". Check .gitignore.")
    }

    git status --short

    # Safely test for HEAD without triggering PowerShell 5.1 NativeCommandError on stderr
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    git rev-parse --verify HEAD 2>$null | Out-Null
    $hasHead = ($LASTEXITCODE -eq 0)
    $ErrorActionPreference = $prevEap

    if (-not $hasHead) {
        git commit -m 'Initial modular split of prompting library'
        if ($LASTEXITCODE -ne 0) { throw 'git commit failed.' }
    } else {
        Write-Host 'Existing commit found; skipping initial commit.'
    }

    $existingTag = @(git tag --list $Tag)
    if ($existingTag.Count -eq 0) {
        git tag -a $Tag -m 'Prompting library baseline'
        if ($LASTEXITCODE -ne 0) { throw 'git tag failed.' }
    } else {
        Write-Host "Tag $Tag already exists; skipping tag creation."
    }

    git branch -M main
    if ($LASTEXITCODE -ne 0) { throw 'git branch -M main failed.' }

    $remotes = @(git remote)
    if ($remotes -notcontains 'origin') {
        git remote add origin $RemoteUrl
        if ($LASTEXITCODE -ne 0) { throw 'git remote add origin failed.' }
    } else {
        $existingOrigin = git remote get-url origin
        Write-Host "Remote 'origin' already set to: $existingOrigin"
    }

    if ($SkipPush) {
        Write-Host 'SkipPush specified. Run these commands once your private GitHub repo is ready:'
        Write-Host '  git push -u origin main'
        Write-Host "  git push origin $Tag"
    } else {
        git push -u origin main
        if ($LASTEXITCODE -ne 0) { throw 'git push main failed. Confirm the private repo exists and you are authenticated.' }
        git push origin $Tag
        if ($LASTEXITCODE -ne 0) { throw "git push $Tag failed." }
        Write-Host "Pushed main and tag $Tag to $RemoteUrl"
    }
}
finally {
    Pop-Location
}
