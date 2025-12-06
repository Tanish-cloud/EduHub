# ⚡ Quick Fix: Port 5000 Already in Use

## One-Command Fix (PowerShell)

Open PowerShell in project folder and run:

```powershell
Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }; Write-Host "✅ Port 5000 freed!"
```

Or use the script:
```powershell
.\kill-port.ps1
```

## One-Command Fix (CMD)

Open CMD in project folder and run:

```cmd
for /f "tokens=5" %a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do taskkill /PID %a /F
```

Or use the batch file:
```cmd
kill-port.bat
```

## Manual Steps

1. **Find the process:**
   ```bash
   netstat -ano | findstr :5000
   ```

2. **Kill it (replace <PID> with number from step 1):**
   ```bash
   taskkill /PID <PID> /F
   ```

3. **Start servers:**
   ```bash
   npm run dev
   ```

## Why This Happens

- Another terminal window has the backend server running
- You closed the terminal without stopping the server (Ctrl+C)
- Another application is using port 5000

## After Fixing

Once port is free, start servers:
```bash
npm run dev
```

Then visit: http://localhost:3000

---

**Need more help?** See `PORT_CONFLICT_FIX.md` for detailed troubleshooting.

