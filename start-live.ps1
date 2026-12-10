# One-command launcher for Sirli Archa unified Lite server (Bot + Live API + Mini App + Renderer + HTTPS Tunnel)
# Run this from a normal Windows PowerShell terminal in the project root:
#   powershell -ExecutionPolicy Bypass -File .\start-live.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

if (-not (Test-Path "apps\bot-gateway\dist\lite.js") -or -not (Test-Path "apps\miniapp\dist\index.html")) {
    Write-Host "Building @sa/bot-gateway and @sa/miniapp..." -ForegroundColor Cyan
    pnpm --filter @sa/bot-gateway build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    pnpm --filter @sa/miniapp build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

# 1. Start local greeting card renderer on 127.0.0.1:3005 if not already listening
$rendererUp = Get-NetTCPConnection -LocalPort 3005 -State Listen -ErrorAction SilentlyContinue
$rendererProc = $null
if (-not $rendererUp) {
    Write-Host "Starting card renderer on http://127.0.0.1:3005 ..." -ForegroundColor Cyan
    $rendererProc = Start-Process -FilePath "pnpm" -ArgumentList "--filter", "@sa/renderer", "lite" -WorkingDirectory $root -PassThru -WindowStyle Hidden
}

# 2. Optionally open a public Cloudflare HTTPS tunnel so Telegram Mini App connects directly to /api/*
$tunnelProc = $null
$tunnelLog = Join-Path $env:TEMP "sa-cloudflared.log"
Remove-Item $tunnelLog -Force -ErrorAction SilentlyContinue

if (Get-Command cloudflared -ErrorAction SilentlyContinue) {
    Write-Host "Starting Cloudflare HTTPS tunnel -> http://127.0.0.1:3001 ..." -ForegroundColor Cyan
    $tunnelProc = Start-Process -FilePath "cloudflared" `
        -ArgumentList "tunnel", "--no-autoupdate", "--url", "http://127.0.0.1:3001", "--logfile", $tunnelLog `
        -WorkingDirectory $root -PassThru -WindowStyle Hidden

    $publicUrl = $null
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Milliseconds 500
        if (Test-Path $tunnelLog) {
            $txt = Get-Content $tunnelLog -Raw -ErrorAction SilentlyContinue
            if ($txt -match 'https://[a-z0-9-]+\.trycloudflare\.com') {
                $publicUrl = $matches[0]
                break
            }
        }
        if ($tunnelProc.HasExited) { break }
    }

    if ($publicUrl) {
        $env:MINIAPP_URL = $publicUrl
        Write-Host "Public HTTPS Mini App + API URL: $publicUrl" -ForegroundColor Green
        Write-Host "Telegram menu button and bot inline buttons will sync automatically to this URL." -ForegroundColor Green
    } else {
        Write-Host "Warning: could not obtain trycloudflare.com URL; falling back to MINIAPP_URL from .env" -ForegroundColor Yellow
    }
} else {
    Write-Host "cloudflared not found; using MINIAPP_URL from .env" -ForegroundColor Yellow
}

# 3. Run unified Bot + Authenticated REST API + Static Mini App server on port 3001
Write-Host "Starting unified Bot + API + Mini App server on http://127.0.0.1:3001 ..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop." -ForegroundColor DarkGray
try {
    & node --env-file=.env apps\bot-gateway\dist\lite.js
} finally {
    if ($tunnelProc -and -not $tunnelProc.HasExited) { Stop-Process -Id $tunnelProc.Id -Force -ErrorAction SilentlyContinue }
    if ($rendererProc -and -not $rendererProc.HasExited) { Stop-Process -Id $rendererProc.Id -Force -ErrorAction SilentlyContinue }
}
