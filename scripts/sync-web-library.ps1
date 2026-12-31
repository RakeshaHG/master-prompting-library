param([switch]$Check, [string]$OutputPath = '')
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$outFile = if ([string]::IsNullOrWhiteSpace($OutputPath)) { [IO.Path]::Combine([string[]]@($repoRoot,'web','src','data','library.json')) } elseif ([IO.Path]::IsPathRooted($OutputPath)) { $OutputPath } else { Join-Path $repoRoot $OutputPath }
$utf8NoBom = New-Object Text.UTF8Encoding($false)
function Read-Norm([string]$p) { ([IO.File]::ReadAllText($p, [Text.Encoding]::UTF8)).Replace("`r`n","`n").Replace("`r","`n") }
function Norm-Rel([string]$b, [string]$t) {
    $c = if ($b) { "$b/$t" } else { $t }
    $st = New-Object 'Collections.Generic.List[string]'
    foreach ($p in $c.Replace('\','/').Split('/')) {
        if ($p -eq '' -or $p -eq '.') { continue }
        if ($p -eq '..') { if ($st.Count -gt 0) { $st.RemoveAt($st.Count - 1) } } else { $st.Add($p) }
    }
    return ($st -join '/')
}
function Get-Slug([string]$p) { [IO.Path]::GetFileNameWithoutExtension($p.Replace('\','/')) }
function Strip-Md([string]$t) { ([regex]::Replace([regex]::Replace([regex]::Replace($t,'\[([^\]]+)\]\([^)]+\)','$1'),'\*\*([^*]+)\*\*','$1'),'`([^`]+)`','$1')).Trim() }
function Get-Placeholders([string]$tpl) {
    $l = New-Object 'Collections.Generic.List[string]'; $s = New-Object 'Collections.Generic.HashSet[string]' ([StringComparer]::Ordinal)
    foreach ($m in [regex]::Matches($tpl, '\[([A-Z][A-Z0-9_ /\+\-,.:]*)\](?!\((?:https?://|\.?\.?/|[^)\r\n]*\.md))')) {
        $tok = $m.Groups[1].Value.Trim(); if ($tok -and $s.Add($tok)) { $l.Add($tok) }
    }
    return $l.ToArray()
}
function Convert-JsonStr([string]$t) {
    $sb = New-Object Text.StringBuilder; [void]$sb.Append('"')
    foreach ($ch in $t.ToCharArray()) {
        $c = [int]$ch
        switch ($c) { 34 { [void]$sb.Append('\"') }; 92 { [void]$sb.Append('\\') }; 8 { [void]$sb.Append('\b') }; 12 { [void]$sb.Append('\f') }; 10 { [void]$sb.Append('\n') }; 13 { [void]$sb.Append('\r') }; 9 { [void]$sb.Append('\t') }; default { if ($c -lt 32) { [void]$sb.AppendFormat('\u{0:x4}', $c) } else { [void]$sb.Append($ch) } } }
    }
    [void]$sb.Append('"'); return $sb.ToString()
}
function Convert-ToJson($v, [int]$d = 0, [switch]$Compact, [switch]$SortKeys) {
    if ($null -eq $v) { return 'null' }
    if ($v -is [bool]) { if ($v) { return 'true' } else { return 'false' } }
    if ($v -is [string] -or $v -is [char]) { return (Convert-JsonStr ([string]$v)) }
    if ($v -is [int] -or $v -is [long] -or $v -is [double] -or $v -is [decimal] -or $v -is [single] -or $v -is [byte]) { return [Convert]::ToString($v, [Globalization.CultureInfo]::InvariantCulture) }
    $nl = if ($Compact) { '' } else { "`n" }; $sp = if ($Compact) { '' } else { ' ' }
    $pad = if ($Compact) { '' } else { '  ' * $d }; $pad1 = if ($Compact) { '' } else { '  ' * ($d + 1) }
    if ($v -is [Collections.IDictionary]) {
        $ks = New-Object 'Collections.Generic.List[string]'; foreach ($k in $v.Keys) { $ks.Add([string]$k) }
        if ($SortKeys) { $ks.Sort([StringComparer]::Ordinal) }
        if ($ks.Count -eq 0) { return '{}' }
        $it = @(foreach ($k in $ks) { "${pad1}$(Convert-JsonStr $k):${sp}$(Convert-ToJson $v[$k] ($d+1) -Compact:$Compact -SortKeys:$SortKeys)" })
        return "{${nl}$($it -join ",${nl}")${nl}${pad}}"
    }
    if ($v -is [Collections.IEnumerable]) {
        $el = @(foreach ($x in $v) { "${pad1}$(Convert-ToJson $x ($d+1) -Compact:$Compact -SortKeys:$SortKeys)" })
        if ($el.Count -eq 0) { return '[]' }
        return "[${nl}$($el -join ",${nl}")${nl}${pad}]"
    }
    if ($v -is [Management.Automation.PSObject]) {
        $ps = New-Object 'Collections.Generic.List[string]'; foreach ($p in $v.PSObject.Properties) { $ps.Add([string]$p.Name) }
        if ($SortKeys) { $ps.Sort([StringComparer]::Ordinal) }
        if ($ps.Count -eq 0) { return '{}' }
        $it = @(foreach ($pn in $ps) { "${pad1}$(Convert-JsonStr $pn):${sp}$(Convert-ToJson $v.PSObject.Properties[$pn].Value ($d+1) -Compact:$Compact -SortKeys:$SortKeys)" })
        return "{${nl}$($it -join ",${nl}")${nl}${pad}}"
    }
    return (Convert-JsonStr ([string]$v))
}
function Parse-Fw([string]$full, [string]$rel, [string]$catId, [bool]$isCustom) {
    $norm = Read-Norm $full; $sl = Get-Slug $rel
    $title = if ($norm -match '(?m)^#\s+(.+)$') { $Matches[1].Trim() } else { $sl }
    if ($isCustom) { $title = [regex]::Replace($title,'\s*\*\(Draft Candidate\)\*$','').Trim() }
    $srcId = if ($norm -match '\*\*Source ID:\*\*\s*`([^`]+)`') { $Matches[1].Trim() } else { '' }
    $when = if ($norm -match '(?m)^\*\*When to use:\*\*\s*(.+)$') { Strip-Md $Matches[1] } else { '' }
    $tm = [regex]::Match($norm,'(?s)## Template\n+(`{3,4})text\n(.*?)\n\1')
    $tpl = if ($tm.Success) { $tm.Groups[2].Value } else { '' }
    $exBlock = if ($norm -match '(?s)## Examples\n+(.*?)(?:\n---\n|\z)') { $Matches[1] } else { '' }
    $exs = New-Object 'Collections.Generic.List[object]'
    foreach ($em in [regex]::Matches($exBlock,'(?s)###\s+(\d+)\.\s+([^\n]+)\n+(`{3,4})text\n(.*?)\n\3')) {
        $num = $em.Groups[1].Value.Trim(); $rt = $em.Groups[2].Value.Trim(); $dm = [regex]::Match($rt,'^(.*?)\s*\(([^()]+)\)$')
        $exs.Add([ordered]@{ id="${sl}-ex-${num}"; title=$(if($dm.Success){$dm.Groups[1].Value.Trim()}else{$rt}); domain=$(if($dm.Success){$dm.Groups[2].Value.Trim()}else{'General'}); body=$em.Groups[4].Value })
    }
    return [ordered]@{ id=$sl; slug=$sl; sourceId=$srcId; order=0; title=$title; categoryId=$catId; whenToUse=$when; template=$tpl; placeholders=@(Get-Placeholders $tpl); microTemplate=''; shortTag=''; examples=$exs.ToArray(); isCustom=$isCustom }
}
function Parse-Table([string]$text, [int]$minCols) {
    $rows = New-Object 'Collections.Generic.List[object]'; $inT = $false
    foreach ($ln in $text.Split("`n")) {
        $t = $ln.Trim()
        if ($t -match '^\|(.+)\|$') {
            if (-not $inT) { $inT = $true; continue }
            if ($t -match '^\|[\s:\-\|]+\|$') { continue }
            $c = @($Matches[1].Split('|') | ForEach-Object { $_.Trim() }); if ($c.Count -ge $minCols) { $rows.Add($c) }
        } elseif ($inT) { break }
    }
    return @{ rows = $rows }
}
function Get-LinkSlugs([string]$cell) {
    $l = New-Object 'Collections.Generic.List[string]'; $s = New-Object 'Collections.Generic.HashSet[string]' ([StringComparer]::Ordinal)
    foreach ($m in [regex]::Matches($cell,'\[[^\]]+\]\(([^)]+\.md)\)')) { $sl = Get-Slug (Norm-Rel 'reference' $m.Groups[1].Value.Trim()); if ($s.Add($sl)) { $l.Add($sl) } }
    return $l.ToArray()
}
$existingObj = $null; $existingCustom = @{}
if (Test-Path -LiteralPath $outFile) {
    $existingObj = ([IO.File]::ReadAllText($outFile,[Text.Encoding]::UTF8)) | ConvertFrom-Json
    foreach ($cf in @($existingObj.customSeedFrameworks)) { if ($null -ne $cf) { $existingCustom[[string]$cf.slug] = $cf } }
}
$cats = @(
    [ordered]@{ id='01-foundations'; number='01'; name='Foundations'; shortName='Foundations'; description='Core blueprints, guardrails, and in-context demonstration patterns.' },
    [ordered]@{ id='02-reasoning'; number='02'; name='Reasoning'; shortName='Reasoning'; description='Multi-step logic, branching exploration, decomposition, and consensus voting.' },
    [ordered]@{ id='03-verification-and-critique'; number='03'; name='Verification & Critique'; shortName='Verification'; description='Self-critique loops, factual verification, negative boundaries, and rubric gates.' },
    [ordered]@{ id='04-interactive-and-perspective'; number='04'; name='Interactive & Perspective'; shortName='Interactive'; description='Clarify-first interviews, adversarial debates, Socratic guidance, and calibration.' },
    [ordered]@{ id='05-context-and-format'; number='05'; name='Context & Format'; shortName='Context & Format'; description='XML grounding, schema extraction, meta-prompting, outlines, and voice cloning.' }
)
$cheat = New-Object 'Collections.Generic.List[object]'; $cheatBySlug = @{}; $cheatOrder = @{}
$csPath = [IO.Path]::Combine([string[]]@($repoRoot,'reference','cheat-sheet.md'))
if (-not (Test-Path -LiteralPath $csPath)) { throw 'Missing reference/cheat-sheet.md' }
foreach ($cm in [regex]::Matches((Read-Norm $csPath),'(?s)###\s+(\d+)\.\s+\[([^\]]+)\]\(([^)]+\.md)\)\s+\*\(([^)]+)\)\*\n+```text\n(.*?)\n```')) {
    $num = $cm.Groups[1].Value.Trim(); $rel = Norm-Rel 'reference' $cm.Groups[3].Value.Trim(); $sl = Get-Slug $rel
    $e = [ordered]@{ number=$num; title=$cm.Groups[2].Value.Trim(); categoryId=$rel.Split('/')[0]; slug=$sl; shortTag=$cm.Groups[4].Value.Trim(); microTemplate=$cm.Groups[5].Value.Trim() }
    $cheat.Add($e); $cheatBySlug[$sl] = $e; $cheatOrder[$sl] = [int]$num
}
$rawFw = New-Object 'Collections.Generic.List[object]'; $totalEx = 0
foreach ($cat in $cats) {
    $dir = Join-Path $repoRoot $cat.id; if (-not (Test-Path -LiteralPath $dir)) { continue }
    foreach ($f in @(Get-ChildItem -LiteralPath $dir -Filter '*.md' -File | Sort-Object Name)) {
        $fw = Parse-Fw $f.FullName "$($cat.id)/$($f.Name)" $cat.id $false
        if ($cheatBySlug.ContainsKey($fw.slug)) { $ce = $cheatBySlug[$fw.slug]; $fw.shortTag = $ce.shortTag; $fw.microTemplate = $ce.microTemplate; $fw.order = $cheatOrder[$fw.slug] }
        else { $fw.shortTag = $fw.whenToUse.Split('.')[0].Trim(); $fw.microTemplate = ($fw.template -split "`n" | Where-Object { $_.Trim() } | Select-Object -First 1); $fw.order = 999 }
        $totalEx += $fw.examples.Count; $rawFw.Add($fw)
    }
}
$sortedFw = @($rawFw | Sort-Object @{ Expression={$_.order} }, @{ Expression={$_.categoryId} }, @{ Expression={$_.slug} })
for ($i = 0; $i -lt $sortedFw.Count; $i++) { $sortedFw[$i].order = $i + 1 }
$customList = New-Object 'Collections.Generic.List[object]'; $mpDir = Join-Path $repoRoot 'my-prompts'
if (Test-Path -LiteralPath $mpDir) {
    $ord = 100
    foreach ($f in @(Get-ChildItem -LiteralPath $mpDir -Filter '*.md' -File | Where-Object { $_.Name -ne 'README.md' } | Sort-Object Name)) {
        $cf = Parse-Fw $f.FullName "my-prompts/$($f.Name)" 'custom' $true; $cf.order = $ord; $ord++
        if ($existingCustom.ContainsKey($cf.slug)) { $prev = $existingCustom[$cf.slug]; $cf.shortTag = [string]$prev.shortTag; $cf.microTemplate = [string]$prev.microTemplate }
        else { $cf.shortTag = $cf.whenToUse.Split('.')[0].Trim(); $cf.microTemplate = ($cf.template -split "`n" | Where-Object { $_.Trim() } | Select-Object -First 1) }
        $customList.Add($cf)
    }
}
$recipes = New-Object 'Collections.Generic.List[object]'; $recPath = [IO.Path]::Combine([string[]]@($repoRoot,'reference','combination-recipes.md'))
if (Test-Path -LiteralPath $recPath) {
    foreach ($rm in [regex]::Matches((Read-Norm $recPath),'(?s)###\s+(\d+)\.\s+([^\n]+)\n+-\s+\*\*Formula:\*\*\s+([^\n]+)\n+-\s+\*\*Best for:\*\*\s+([^\n]+)')) {
        $num = $rm.Groups[1].Value.Trim(); $name = [regex]::Replace($rm.Groups[2].Value.Trim(),'^The\s+"(.+)"$','$1').Trim(); $formula = $rm.Groups[3].Value.Trim()
        $slg = New-Object 'Collections.Generic.List[string]'; $lbl = New-Object 'Collections.Generic.List[string]'
        foreach ($lm in [regex]::Matches($formula,'\[([^\]]+)\]\(([^)]+\.md)\)')) { $lbl.Add($lm.Groups[1].Value.Trim()); $slg.Add((Get-Slug (Norm-Rel 'reference' $lm.Groups[2].Value.Trim()))) }
        $recipes.Add([ordered]@{ id="recipe-${num}"; number=$num; name=$name; formulaSlugs=$slg.ToArray(); formulaLabels=$lbl.ToArray(); connectorType=$(if($formula.Contains('->')){'sequential'}else{'parallel'}); bestFor=$rm.Groups[4].Value.Trim() })
    }
}
$trouble = New-Object 'Collections.Generic.List[object]'; $trbPath = [IO.Path]::Combine([string[]]@($repoRoot,'reference','troubleshooting-guide.md'))
if (Test-Path -LiteralPath $trbPath) { $n=0; foreach ($c in (Parse-Table (Read-Norm $trbPath) 3).rows) { $n++; $trouble.Add([ordered]@{ id="trouble-${n}"; symptom=(Strip-Md $c[0]); rootCause=(Strip-Md $c[1]); immediateFix=(Strip-Md $c[2]); recommendedSlugs=@(Get-LinkSlugs $c[2]) }) } }
$pairings = New-Object 'Collections.Generic.List[object]'; $selPath = [IO.Path]::Combine([string[]]@($repoRoot,'reference','selection-matrix.md'))
if ((Test-Path -LiteralPath $selPath) -and ((Read-Norm $selPath) -match '(?s)##\s+Pairing Table\n+(.*)$')) { $n=0; foreach ($c in (Parse-Table $Matches[1] 2).rows) { $n++; $pairings.Add([ordered]@{ id="pair-${n}"; situation=(Strip-Md $c[0]); recommendationText=(Strip-Md $c[1]); recommendedSlugs=@(Get-LinkSlugs $c[1]) }) } }
$dataset = [ordered]@{ categories=$cats; frameworks=$sortedFw; customSeedFrameworks=$customList.ToArray(); cheatEntries=$cheat.ToArray(); recipes=$recipes.ToArray(); troubleshooting=$trouble.ToArray(); pairingTable=$pairings.ToArray() }
$summary = "$($cats.Count) categories, $($sortedFw.Count) frameworks, $totalEx examples, $($customList.Count) custom drafts, $($cheat.Count) cheat entries, $($recipes.Count) recipes, $($trouble.Count) troubleshooting rows, $($pairings.Count) pairings"
if ($Check) {
    if ($null -eq $existingObj) { Write-Host "SYNC CHECK FAILED: $outFile does not exist." -ForegroundColor Red; exit 1 }
    $diffs = New-Object 'Collections.Generic.List[string]'
    foreach ($sec in $dataset.Keys) {
        $gen = @($dataset[$sec]); $cp = $existingObj.PSObject.Properties[$sec]
        if ($null -eq $cp) { $diffs.Add("Missing section: $sec"); continue }
        $cur = @($cp.Value)
        if ($gen.Count -ne $cur.Count) { $diffs.Add("Section '$sec' count mismatch: current=$($cur.Count), generated=$($gen.Count)"); continue }
        for ($i = 0; $i -lt $gen.Count; $i++) {
            if ((Convert-ToJson $gen[$i] -Compact -SortKeys) -ne (Convert-ToJson $cur[$i] -Compact -SortKeys)) {
                $lb = if ($gen[$i].Contains('slug') -and $gen[$i]['slug']) { $gen[$i]['slug'] } elseif ($gen[$i].Contains('id')) { $gen[$i]['id'] } else { "index $i" }
                $fd = @(foreach ($fk in $gen[$i].Keys) { $fp=$cur[$i].PSObject.Properties[$fk]; $fv=if($null -eq $fp){'<MISSING>'}else{Convert-ToJson $fp.Value -Compact -SortKeys}; if((Convert-ToJson $gen[$i][$fk] -Compact -SortKeys) -ne $fv){$fk} })
                $diffs.Add("${sec}[$lb] differs in: $($fd -join ', ')")
            }
        }
    }
    if ($diffs.Count -gt 0) { Write-Host "SYNC CHECK FAILED ($($diffs.Count) difference(s)):" -ForegroundColor Yellow; foreach ($d in $diffs) { Write-Host "  - $d" }; exit 1 }
    Write-Host "SYNC CHECK OK: web/src/data/library.json matches Markdown sources ($summary)." -ForegroundColor Green; exit 0
}
$outDir = Split-Path -Parent $outFile; if (-not (Test-Path -LiteralPath $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }
[IO.File]::WriteAllText($outFile, (Convert-ToJson $dataset) + "`n", $utf8NoBom)
Write-Host "Synced $outFile ($summary)." -ForegroundColor Green
