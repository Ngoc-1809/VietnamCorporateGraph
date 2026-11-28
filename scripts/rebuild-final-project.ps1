# Rebuild the final graph from the local campaign data (no crawler, no GPU unless ER v2 calls Qwen for advice).
# Chain: preview -> ER v2 -> passed build -> quarantine -> unified -> name repair -> evidence gate v4
#        -> precision filter v1 -> merge v2.1 -> network statistics -> (Neo4j) -> ACTIVE.txt
# Every step writes a NEW snapshot under data/final_project; earlier snapshots are never modified.
# -Core keeps only corroborated (tier A) and single-event (tier B, sanction/prosecution) edges: the high-precision core.
# -Neo4j also imports the result into the local Neo4j as (:KGEntity)-[:<PREDICATE>]->(:KGEntity).
param([switch]$NoQwen, [switch]$KeepActive, [switch]$Core, [switch]$Neo4j)
$ErrorActionPreference = 'Stop'
$projectRoot = 'T:\VietnamCorporateGraph'
Set-Location -LiteralPath $projectRoot
. .\scripts\enter-project.ps1
.\scripts\verify-storage.ps1
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
$env:PYTHONIOENCODING = 'utf-8'
$activeFile = 'data\final_project\ACTIVE.txt'
$activeBefore = if (Test-Path $activeFile) { (Get-Content $activeFile -Raw).Trim() } else { '' }
function Restore-Active { if ($activeBefore) { Set-Content -LiteralPath $activeFile -Value $activeBefore -NoNewline -Encoding ascii } }
function Invoke-Step($name, [scriptblock]$body) {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] $name"
    & $body
    if ($LASTEXITCODE -ne 0) { Restore-Active; throw "$name failed (exit $LASTEXITCODE)" }
}

Invoke-Step 'graph preview' { uv run python -m vckg.graph.preview build }
$sid = (Get-Content 'data\graph_preview\LATEST.txt' -Raw).Trim()
$erDir = Join-Path $projectRoot "data\entity_resolution\final_$sid"
$qwen = if ($NoQwen) { @('--no-qwen') } else { @('--qwen-budget', '1000') }
Invoke-Step 'entity resolution v2' { uv run python -m vckg.entity_resolution.v2 run --snapshot "data\graph_preview\$sid" --out $erDir @qwen }
# build.py and quarantine.py point ACTIVE.txt at their output; it is restored until the final snapshot exists.
Invoke-Step 'passed layer' { uv run python -m vckg.final_project.build --er $erDir --out data\final_project --random-trials 20 }
Restore-Active
Invoke-Step 'quarantine layer' { uv run python -m vckg.final_project.quarantine --passed "data\final_project\$sid-gate-v3" --out data\final_project }
Restore-Active
$dual = (Get-ChildItem 'data\final_project' -Directory -Filter "$sid-gate-v3-dual-*" | Sort-Object Name | Select-Object -Last 1).FullName
Invoke-Step 'unified graph' { uv run python -m vckg.final_project.unified $dual }
$names = "$dual-names-v2"
Copy-Item -LiteralPath $dual -Destination $names -Recurse
Invoke-Step 'organisation name repair' { uv run python -m vckg.final_project.name_repair $names --fts "$erDir\corpus_fts.sqlite" }
$tag = if ($Core) { 'core' } else { 'all' }
$tiers = if ($Core) { @('--tiers', 'A_CORROBORATED,B_SINGLE_EVENT') } else { @() }
Invoke-Step 'evidence gate v4' { uv run python -m vckg.final_project.evidence_gate $names --name "$sid-$tag-evgate-v4" --policy clean_id --er-db "$erDir\er_v2.sqlite" @tiers }
Invoke-Step 'precision filter v1' { uv run python -m vckg.final_project.precision_filter "data\final_project\$sid-$tag-evgate-v4" --name "$sid-$tag-evgate-v4-pf1" }
Invoke-Step 'merge v2.1' { uv run python -m vckg.final_project.merge_v2 "data\final_project\$sid-$tag-evgate-v4-pf1" --name "$sid-$tag-final" }
$final = Join-Path $projectRoot "data\final_project\$sid-$tag-final"
Invoke-Step 'network statistics' { uv run python -m vckg.final_project.network_stats $final }
if ($Neo4j) {
    .\scripts\start-neo4j.ps1
    Invoke-Step 'Neo4j import (KGEntity)' { uv run python -m vckg.final_project.neo4j_sync --snapshot $final }
}
if ($KeepActive) { Restore-Active } else { Set-Content -LiteralPath $activeFile -Value $final -NoNewline -Encoding ascii }
Write-Host "Final snapshot: $final"
Write-Host "Metrics: $final\derived\unified_metrics.json"
Write-Host "ACTIVE.txt -> $((Get-Content $activeFile -Raw).Trim())"
