# 🔧 Fix: Port 5000 Already in Use

## The Problem

You're seeing this error:
```
Error: listen EADDRINUSE: address already in use :::5000
```

This means **port 5000 is already being used** by another process (likely another backend server instance).

## Quick Fix

### Option 1: Kill the Process (Windows)

**Method A: Use the script**
```bash
kill-port.bat
```

**Method B: Manual**
```bash
# Find the process
netstat -ano | findstr :5000

# Kill it (replace PID with the number from above)
taskkill /PID <PID> /F
```

**Method C: PowerShell**
```powershell
# Find and kill process on port 5000
$process = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
if ($process) {
    Stop-Process -Id $process -Force
    Write-Host "✅ Process killed"
} else {
    Write-Host "No process found on port 5000"
}
```

### Option 2: Use a Different Port

If you want to keep the other process running, use a different port:

1. **Update `backend/.env`:**
   ```
   PORT=5001
   MONGODB_URI=mongodb://localhost:27017/eduhub
   ```

2. **Update `frontend/.env.local`:**
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5001/api
   ```

3. **Restart servers:**
   ```bash
   npm run dev
   ```

## Step-by-Step Solution

1. **Check what's using port 5000:**
   ```bash
   netstat -ano | findstr :5000
   ```

2. **Note the PID (last number in the output)**

3. **Kill the process:**
   ```bash
   taskkill /PID <PID> /F
   ```

4. **Verify port is free:**
   ```bash
   netstat -ano | findstr :5000
   ```
   (Should show nothing)

5. **Start your servers:**
   ```bash
   npm run dev
   ```

## Alternative: Close All Node Processes

If you have multiple Node.js processes running:

```bash
taskkill /IM node.exe /F
```

**Warning:** This will kill ALL Node.js processes, including other projects!

## After Fixing

Once port 5000 is free:

1. **Start servers:**
   ```bash
   npm run dev
   ```

2. **Verify backend is running:**
   Open: http://localhost:5000/api/health

3. **Check frontend:**
   Open: http://localhost:3000

## Prevention

To avoid this in the future:

- Always stop servers with `Ctrl+C` before closing terminal
- Check for running processes before starting: `netstat -ano | findstr :5000`
- Use the kill-port script before starting: `kill-port.bat`

---

**Quick Command Summary:**
```bash
# Kill port 5000 process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use the script
kill-port.bat
```

