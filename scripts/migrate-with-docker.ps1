# Copies the Supabase database from the OLD project to the NEW project (PLRSTAX) using Docker.
# No Postgres install needed - uses the official postgres:17 image.
# Requirements: Docker Desktop running.
# Run from the taxation-main folder:
#   powershell -ExecutionPolicy Bypass -File scripts\migrate-with-docker.ps1
# Use the "Session pooler" connection strings from each project's Connect button.

$ErrorActionPreference = "Stop"

docker info *> $null
if ($LASTEXITCODE -ne 0) { Write-Host "Docker is not running. Start Docker Desktop and try again." -ForegroundColor Red; exit 1 }

$OLD = Read-Host "Paste OLD project Session pooler connection string"
$NEW = Read-Host "Paste NEW project (PLRSTAX) Session pooler connection string"

$work = $PSScriptRoot
$dump = Join-Path $work "taxation_backup.sql"

Write-Host "`n[0/3] Pulling postgres:17 image (first time only)..." -ForegroundColor Cyan
docker pull postgres:17 | Out-Null

Write-Host "[1/3] Dumping public schema from OLD project..." -ForegroundColor Cyan
docker run --rm -v "${work}:/work" postgres:17 pg_dump "$OLD" --schema=public --no-owner --no-privileges -f /work/taxation_backup.sql
if ($LASTEXITCODE -ne 0) { Write-Host "pg_dump failed. Check the OLD connection string/password." -ForegroundColor Red; exit 1 }

Write-Host "[2/3] Preparing dump (removing CREATE SCHEMA public)..." -ForegroundColor Cyan
(Get-Content $dump) | Where-Object { $_ -notmatch '^CREATE SCHEMA public;' } | Set-Content $dump -Encoding UTF8

Write-Host "[3/3] Restoring into NEW project..." -ForegroundColor Cyan
docker run --rm -v "${work}:/work" postgres:17 psql "$NEW" -v ON_ERROR_STOP=1 --single-transaction -c "SET session_replication_role = replica" -f /work/taxation_backup.sql
if ($LASTEXITCODE -ne 0) { Write-Host "Restore failed - nothing was written (single transaction). Send me the error." -ForegroundColor Red; exit 1 }

Write-Host "`nRow counts in NEW project (public tables):" -ForegroundColor Green
docker run --rm postgres:17 psql "$NEW" -c "ANALYZE;" -c "SELECT relname AS table, n_live_tup AS rows FROM pg_stat_user_tables WHERE schemaname='public' ORDER BY relname;"

Write-Host "`nDone. Delete $dump once you've checked everything (it contains your data)." -ForegroundColor Green
