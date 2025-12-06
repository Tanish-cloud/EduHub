# Kill Process Using Port 5000
Write-Host "========================================"
Write-Host "  Kill Process Using Port 5000"
Write-Host "========================================"
Write-Host ""

$port = 5000
Write-Host "Finding process using port $port..."

try {
    $connection = Get-NetTCPConnection -LocalPort $port -ErrorAction Stop
    $pid = $connection.OwningProcess
    $process = Get-Process -Id $pid -ErrorAction Stop
    
    Write-Host "Process found:"
    Write-Host "  PID: $pid"
    Write-Host "  Name: $($process.ProcessName)"
    Write-Host "  Path: $($process.Path)"
    Write-Host ""
    Write-Host "Killing process..."
    
    Stop-Process -Id $pid -Force
    Write-Host "✅ Process killed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now start the servers:" -ForegroundColor Cyan
    Write-Host "  npm run dev" -ForegroundColor Yellow
} catch {
    Write-Host "✅ No process found using port $port" -ForegroundColor Green
    Write-Host "Port is available!"
}

Write-Host ""
Read-Host "Press Enter to exit"

