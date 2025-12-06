# 🔧 Fix Port 5000 in PowerShell

## Quick Fix (Copy & Paste)

Run this command in PowerShell:

```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force; Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }; Write-Host "✅ Port 5000 freed!"
```

## Or Use the Script

**From project root:**
```powershell
.\fix-port-5000.ps1
```

**Or:**
```powershell
powershell -ExecutionPolicy Bypass -File fix-port-5000.ps1
```

## For Batch Files in PowerShell

If you want to run `.bat` files in PowerShell:

```powershell
cmd /c fix-port-5000.bat
```

Or:

```powershell
.\fix-port-5000.bat
```

## One-Line Solution

```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

Then wait 2 seconds and restart:
```bash
npm run dev
```

---

**Note**: PowerShell requires `.\` prefix to run scripts in the current directory, or use `cmd /c` for batch files.

