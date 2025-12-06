# ⚡ Quick Fix: Port 5000 Already in Use

## Immediate Solution

Run this command in your terminal:

```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

Or use the batch file:

```cmd
fix-port-5000.bat
```

Or manually:

```cmd
taskkill /F /IM node.exe
```

## Then Restart

After killing the processes, wait 2 seconds and restart:

```bash
npm run dev
```

## Alternative: Use Different Port

If you want to keep the other process running, change the port:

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

## Why This Happens

- Another terminal window has the backend server running
- You closed the terminal without stopping the server (Ctrl+C)
- The server crashed but the process is still running

## Prevention

Always stop servers with `Ctrl+C` before closing the terminal!

