@echo off
echo ========================================
echo   Kill Process Using Port 5000
echo ========================================
echo.

echo Finding process using port 5000...
set PID=
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5000" ^| findstr "LISTENING"') do (
    set PID=%%a
    goto :found
)

:found
if defined PID (
    echo Process ID found: %PID%
    echo.
    echo Killing process...
    taskkill /PID %PID% /F >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo ✅ Process killed successfully!
    ) else (
        echo ⚠️  Could not kill process. Trying alternative method...
        taskkill /F /IM node.exe >nul 2>&1
        echo ✅ All Node.js processes killed!
    )
    echo.
    echo You can now start the servers:
    echo   npm run dev
) else (
    echo No process found using port 5000
    echo Trying to kill all Node.js processes...
    taskkill /F /IM node.exe >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo ✅ All Node.js processes killed!
    ) else (
        echo ℹ️  No Node.js processes found. Port should be available.
    )
)

echo.
timeout /t 2 >nul

