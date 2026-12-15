# ==============================================================
# Script: Run Expo over Cloudflare Tunnel (Scan from ANY network)
# ==============================================================

$ErrorActionPreference = "Stop"

# 1. Check for cloudflared.exe, download if missing
$cloudflaredPath = Join-Path $PSScriptRoot "cloudflared.exe"
if (-not (Test-Path $cloudflaredPath)) {
    Write-Host "[1/3] Downloading Cloudflare Tunnel (cloudflared.exe)..." -ForegroundColor Cyan
    $downloadUrl = "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe"
    Invoke-WebRequest -Uri $downloadUrl -OutFile $cloudflaredPath
    Write-Host "Download complete!" -ForegroundColor Green
} else {
    Write-Host "[1/3] Found Cloudflare Tunnel (cloudflared.exe)" -ForegroundColor Green
}

# 2. Start Cloudflare Tunnel pointing to Metro port 8081
Write-Host "[2/3] Starting Cloudflare Tunnel on port 8081..." -ForegroundColor Cyan
$logFile = Join-Path $PSScriptRoot "cloudflare.log"
if (Test-Path $logFile) { Remove-Item $logFile -Force }

$process = Start-Process -FilePath $cloudflaredPath -ArgumentList "tunnel", "--url", "http://localhost:8081" -RedirectStandardError $logFile -NoNewWindow -PassThru

# Wait for Public URL from Cloudflare log
$tunnelUrl = ""
$timeout = 30
$elapsed = 0

while (-not $tunnelUrl -and $elapsed -lt $timeout) {
    Start-Sleep -Seconds 1
    $elapsed++
    if (Test-Path $logFile) {
        $logContent = Get-Content $logFile -Raw -ErrorAction SilentlyContinue
        if ($logContent -match "https://[a-zA-Z0-9-]+\.trycloudflare\.com") {
            $tunnelUrl = $matches[0]
        }
    }
}

if (-not $tunnelUrl) {
    Write-Host "Could not retrieve URL from Cloudflare. Falling back to ngrok tunnel..." -ForegroundColor Yellow
    if ($process -and -not $process.HasExited) {
        Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
    }
    npx.cmd expo start --tunnel ngrok
    exit 0
}

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "Cloudflare Tunnel is READY! Scan QR from ANY network (4G/5G/Wi-Fi)" -ForegroundColor Yellow
Write-Host "Public URL: $tunnelUrl" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Green

# 3. Pass URL to Expo Packager Proxy so QR Code uses the public tunnel
Write-Host "[3/3] Starting Expo Server with Public QR Code..." -ForegroundColor Cyan
$env:EXPO_PACKAGER_PROXY_URL = $tunnelUrl

try {
    npx.cmd expo start
} finally {
    if ($process -and -not $process.HasExited) {
        Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
    }
}
