@echo off
echo ========================================
echo   Fix Port 5000 - Quick Solution
echo ========================================
echo.

echo Step 1: Killing all Node.js processes...
taskkill /F /IM node.exe >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ✅ All Node.js processes killed!
) else (
    echo ℹ️  No Node.js processes found
)
echo.

echo Step 2: Waiting 2 seconds...
timeout /t 2 /nobreak >nul
echo.

echo Step 3: Checking port 5000...
netstat -ano | findstr ":5000" >nul
if %ERRORLEVEL% EQU 0 (
    echo ⚠️  Port 5000 is still in use
    echo.
    echo Finding and killing process...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5000" ^| findstr "LISTENING"') do (
        echo Killing PID: %%a
        taskkill /PID %%a /F >nul 2>&1
    )
) else (
    echo ✅ Port 5000 is now available!
)
echo.

echo ========================================
echo   Port 5000 should now be free!
echo ========================================
echo.
echo You can now run: npm run dev
echo.

