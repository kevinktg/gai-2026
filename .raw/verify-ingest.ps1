# verify-ingest.ps1 — the five-box gate for 03. Run from anywhere.
# Usage:  powershell -File .raw\verify-ingest.ps1            (all manifest-tracked sources)
#         powershell -File .raw\verify-ingest.ps1 -Batch reingest-2026-07-20
# Prints a table. Exit 0 = all pass, 1 = at least one fail.
param([string]$Batch = '')

$r = 'C:\Users\kevin\Documents\03'
$w = "$r\wiki"
$mp = "$r\.raw\.manifest.json"

if (-not (Test-Path $mp)) { Write-Host "CANONICAL MANIFEST MISSING: $mp" -ForegroundColor Red; exit 1 }
try { $m = Get-Content $mp -Raw | ConvertFrom-Json } catch { Write-Host "MANIFEST INVALID JSON" -ForegroundColor Red; exit 1 }

# load vault once
$body = @{}
Get-ChildItem $w -Recurse -Filter *.md -File | ForEach-Object { $body[$_.FullName.Replace("$w\", '')] = (Get-Content $_.FullName -Raw) }
$idx = Get-Content "$w\index.md" -Raw
$log = Get-Content "$w\log.md" -Raw

# STRICT crosslink count: exclude meta\, log.md, index.md.
# index.md is a catalog - counting it hands every listed page a free +1.
function Get-Inbound($title) {
    $n = 0; $struct = 0
    foreach ($k in $body.Keys) {
        if ($k -like 'meta\*' -or $k -eq 'log.md' -or $k -eq 'index.md') { continue }
        if ([System.IO.Path]::GetFileNameWithoutExtension($k) -eq $title) { continue }
        if ($body[$k] -match "\[\[(sources/)?$([regex]::Escape($title))(\||\]\])") {
            $n++
            if ($k -notlike 'sources\*') { $struct++ }   # structural = a page that DERIVES from the source
        }
    }
    return @($n, $struct)
}

$rows = @(); $fails = 0
foreach ($key in ($m.sources.PSObject.Properties.Name | Sort-Object)) {
    $e = $m.sources.$key
    if ($Batch -and $e.batch -ne $Batch) { continue }

    # resolve page title from pages_updated, else from the raw filename
    $page = $null
    if ($e.pages_updated) { $page = ($e.pages_updated | Where-Object { $_ -like 'wiki/sources/*' } | Select-Object -First 1) }
    $title = if ($page) { [System.IO.Path]::GetFileNameWithoutExtension($page) } else { ($key -split '/')[-1] -replace '\.md$', '' }

    $inb = Get-Inbound $title

    # hash vs live disk
    $path = "$r\" + ($key -replace '^03/', '.raw\' -replace '/', '\')
    $hashState = if (-not $e.hash) { 'NO-HASH' }
                 elseif (-not (Test-Path $path)) { 'NO-FILE' }
                 elseif ((Get-FileHash $path -Algorithm MD5).Hash.ToLower() -eq $e.hash) { 'MATCH' }
                 else { 'MISMATCH' }

    $inIdx = if ($idx -match [regex]::Escape($title)) { 'Y' } else { 'n' }
    $inLog = if ($log -match [regex]::Escape($title)) { 'Y' } else { 'n' }
    $pageExists = Test-Path "$w\sources\$title.md"
    $bytes = if ($pageExists) { (Get-Item "$w\sources\$title.md").Length } else { 0 }

    $pass = ($inb[0] -ge 8 -and $hashState -eq 'MATCH' -and $inIdx -eq 'Y' -and $inLog -eq 'Y' -and $pageExists)
    if (-not $pass) { $fails++ }

    $rows += [pscustomobject]@{
        Source = $title; In = $inb[0]; Struct = $inb[1]; Hash = $hashState
        Idx = $inIdx; Log = $inLog; Bytes = $bytes; Result = $(if ($pass) { 'PASS' } else { 'FAIL' })
    }
}

$rows | Sort-Object Result, @{e='In';Descending=$true} | Format-Table -AutoSize

Write-Host ""
Write-Host ("PASS: {0} / {1}" -f ($rows.Count - $fails), $rows.Count)
Write-Host ("vault pages: {0} | source pages: {1} | manifest keys: {2}" -f `
    (Get-ChildItem $w -Recurse -Filter *.md -File).Count, `
    (Get-ChildItem "$w\sources" -Filter *.md -File).Count, `
    ($m.sources.PSObject.Properties.Name).Count)

# stub detector - a page far smaller than its raw source was never really ingested
Write-Host ""
Write-Host "STUB CHECK (page < 40% of raw source size = suspect):"
$stub = 0
foreach ($row in $rows) {
    $k = ($m.sources.PSObject.Properties.Name | Where-Object { $m.sources.$_.pages_updated -match [regex]::Escape($row.Source) } | Select-Object -First 1)
    if (-not $k) { continue }
    $p = "$r\" + ($k -replace '^03/', '.raw\' -replace '/', '\')
    if (Test-Path $p) {
        $rawLen = (Get-Item $p).Length
        if ($rawLen -gt 0 -and $row.Bytes -gt 0 -and ($row.Bytes / $rawLen) -lt 0.4) {
            Write-Host ("  SUSPECT {0,-42} page={1}b raw={2}b ({3}%)" -f $row.Source, $row.Bytes, $rawLen, [math]::Round(100 * $row.Bytes / $rawLen))
            $stub++
        }
    }
}
if ($stub -eq 0) { Write-Host "  none" }

exit $(if ($fails -gt 0) { 1 } else { 0 })
