param(
  [int]$RetentionDays = 14
)

$ErrorActionPreference = 'Stop'

$backendDir = Split-Path -Parent $PSScriptRoot
$rootDir = Split-Path -Parent $backendDir
$envFile = Join-Path $backendDir '.env'
$backupDir = Join-Path $rootDir 'backups'

if (-not (Test-Path $envFile)) {
  throw "Không tìm thấy file cấu hình tại $envFile"
}

$dbLine = Get-Content $envFile | Where-Object { $_ -match '^DATABASE_URL=' } | Select-Object -First 1
if (-not $dbLine) {
  throw "Không tìm thấy DATABASE_URL trong $envFile"
}

$dbUrl = ($dbLine -replace '^DATABASE_URL=', '').Trim().Trim('"').Trim("'")
# Strip all Prisma query parameters (schema, connection_limit, pool_timeout) for native pg_dump
$dbUrl = ($dbUrl -replace '\?.*$', '')
if (-not (Test-Path $backupDir)) {
  New-Item -ItemType Directory -Path $backupDir | Out-Null
}

$pgDumpCmd = Get-Command pg_dump -ErrorAction SilentlyContinue
if (-not $pgDumpCmd) {
  $candidate = Get-ChildItem 'C:\Program Files\PostgreSQL\*\bin\pg_dump.exe' -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending |
    Select-Object -First 1
  if ($candidate) {
    $pgDumpExe = $candidate.FullName
  } else {
    throw "Chưa tìm thấy pg_dump.exe trong PATH hoặc C:\Program Files\PostgreSQL"
  }
} else {
  $pgDumpExe = $pgDumpCmd.Source
}

$timestamp = Get-Date -Format 'yyyyMMdd_HHmmss'
$outFile = Join-Path $backupDir "nihon_$timestamp.sql"

Write-Host "Đang sao lưu PostgreSQL vào $outFile ..."
& $pgDumpExe --dbname="$dbUrl" --no-owner --no-privileges --file="$outFile"
if ($LASTEXITCODE -ne 0) {
  throw "pg_dump thất bại với mã $LASTEXITCODE"
}

$cutoff = (Get-Date).AddDays(-$RetentionDays)
Get-ChildItem $backupDir -Filter 'nihon_*.sql' | Where-Object { $_.LastWriteTime -lt $cutoff } | Remove-Item -Force

$sizeKb = [Math]::Round((Get-Item $outFile).Length / 1KB, 1)
Write-Host "Sao lưu thành công ($sizeKb KB). Đã dọn bản cũ hơn $RetentionDays ngày."
