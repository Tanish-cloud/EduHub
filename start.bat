@echo off
echo ========================================
echo   EduHub - Starting Application
echo ========================================
echo.

REM Check if .env files exist
if not exist "backend\.env" (
    echo Creating backend/.env file...
    echo PORT=5000 > backend\.env
    echo MONGODB_URI=mongodb://localhost:27017/eduhub >> backend\.env
)

if not exist "frontend\.env.local" (
    echo Creating frontend/.env.local file...
    echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > frontend\.env.local
)

echo.
echo Checking MongoDB connection...
echo (Make sure MongoDB is running!)
echo.

echo Starting backend and frontend servers...
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Press Ctrl+C to stop both servers
echo.

npm run dev

