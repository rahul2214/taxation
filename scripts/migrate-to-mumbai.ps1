# Copies the Supabase database from the old (Sydney) project to the new (Mumbai) project.
# Needs PostgreSQL 17 "Command Line Tools" installed (pg_dump + psql on PATH).
# Run from PowerShell:  powershell -ExecutionPolicy Bypass -File scripts\migrate-to-mumbai.ps1
# Use the "Session pooler" connection strings from each project's Connect button.

$ErrorActionPreference = "Stop"

foreach ($tool in @("pg_dump", "psql")) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        Write-Host "$tool not found. Install PostgreSQL 17 Command Line Tools and add its bin folder to PATH." -ForegroundColor Red
        exit 1
    }
}

$OLD = Read-Host "Paste OLD (Sydney) Session pooler connection string"
$NEW = Read-Host "Paste NEW (Mumbai) Session pooler connection string"

$dump = Join-Path $PSScriptRoot "taxation_backup.sql"

Write-Host "`n[1/3] Dumping public schema from Sydney..." -ForegroundColor Cyan
pg_dump $OLD --schema=public --no-owner --no-privileges -f $dump
if ($LASTEXITCODE -ne 0) { Write-Host "pg_dump failed." -ForegroundColor Red; exit 1 }

Write-Host "[2/3] Preparing dump (removing CREATE SCHEMA public)..." -ForegroundColor Cyan
(Get-Content $dump) | Where-Object { $_ -notmatch '^CREATE SCHEMA public;' } | Set-Content $dump -Encoding UTF8

Write-Host "[3/3] Restoring into Mumbai..." -ForegroundColor Cyan
psql $NEW -v ON_ERROR_STOP=1 --single-transaction -c "SET session_replication_role = replica" -f $dump
if ($LASTEXITCODE -ne 0) { Write-Host "Restore failed - nothing was written (single transaction). Send me the error." -ForegroundColor Red; exit 1 }

Write-Host "`nRow counts in Mumbai (public tables):" -ForegroundColor Green
psql $NEW -c "SELECT relname AS table, n_live_tup AS rows FROM pg_stat_user_tables WHERE schemaname='public' ORDER BY relname;"

Write-Host "`nDone. Delete $dump once you've checked everything (it contains your data)." -ForegroundColor Green
