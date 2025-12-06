# Fix Port 5000 - PowerShell Script
Write-Host "========================================"
Write-Host "  Fix Port 5000 - Quick Solution"
Write-Host "========================================"
Write-Host ""

Write-Host "Step 1: Killing all Node.js processes..."
$nodeProcesses = Get-Process node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "✅ All Node.js processes killed!" -ForegroundColor Green
} else {
    Write-Host "ℹ️  No Node.js processes found" -ForegroundColor Yellow
}
Write-Host ""

Write-Host "Step 2: Waiting 2 seconds..."
Start-Sleep -Seconds 2
Write-Host ""

Write-Host "Step 3: Checking port 5000..."
$portConnection = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
if ($portConnection) {
    Write-Host "⚠️  Port 5000 is still in use" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Finding and killing process..."
    $portConnection | ForEach-Object {
        $pid = $_.OwningProcess
        Write-Host "Killing PID: $pid"
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
    Write-Host "✅ Process killed!" -ForegroundColor Green
} else {
    Write-Host "✅ Port 5000 is now available!" -ForegroundColor Green
}
Write-Host ""

Write-Host "========================================"
Write-Host "  Port 5000 should now be free!"
Write-Host "========================================"
Write-Host ""
Write-Host "You can now run: npm run dev" -ForegroundColor Cyan
Write-Host ""

