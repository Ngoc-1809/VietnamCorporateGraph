# Rebuild the knowledge graph from the local campaign data (no crawler; GPU only if ER v2 asks Qwen for advice).
#   1. aggregate + preview : NLP chunk outputs -> one snapshot of candidate relations
#   2. ER v2               : global entity resolution -> evidence rows with canonical ids
#   3. vckg.kg build       : assemble -> names -> gate -> merge -> analyse, all in one derived/unified.sqlite
# -Core keeps corroborated (tier A) and single-event (tier B) edges only. -Neo4j imports the result. -KeepActive leaves
# data\final_project\ACTIVE.txt unchanged. -Er <dir> reuses a finished ER v2 run and skips steps 1-2.
param([switch]$NoQwen, [switch]$KeepActive, [switch]$Core, [switch]$Neo4j, [string]$Er)
$ErrorActionPreference = 'Stop'
$projectRoot = 'T:\VietnamCorporateGraph'
Set-Location -LiteralPath $projectRoot
. .\scripts\enter-project.ps1
.\scripts\verify-storage.ps1
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
$env:PYTHONIOENCODING = 'utf-8'
function Invoke-Step($name, [scriptblock]$body) {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] $name"
    & $body
    if ($LASTEXITCODE -ne 0) { throw "$name failed (exit $LASTEXITCODE)" }
}

if (-not $Er) {
    Invoke-Step 'aggregate + graph preview' { uv run python -m vckg.graph.preview build }
    $sid = (Get-Content 'data\graph_preview\LATEST.txt' -Raw).Trim()
    $Er = Join-Path $projectRoot "data\entity_resolution\final_$sid"
    $qwen = if ($NoQwen) { @('--no-qwen') } else { @('--qwen-budget', '1000') }
    Invoke-Step 'entity resolution v2' { uv run python -m vckg.entity_resolution.v2 run --snapshot "data\graph_preview\$sid" --out $Er @qwen }
}
$profile = if ($Core) { 'core' } else { 'full' }
$extra = @()
if ($Neo4j) { .\scripts\start-neo4j.ps1; $extra += '--neo4j' }
if (-not $KeepActive) { $extra += '--activate' }
Invoke-Step "graph build ($profile)" { uv run python -m vckg.kg build --er $Er --profile $profile @extra }
Write-Host "ACTIVE.txt -> $((Get-Content 'data\final_project\ACTIVE.txt' -Raw).Trim())"
