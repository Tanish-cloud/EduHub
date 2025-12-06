@echo off
echo ========================================
echo   EduHub - Seeding Database
echo ========================================
echo.

cd backend
echo Checking MongoDB connection...
echo.

node seed.js

echo.
echo ========================================
echo.
if %ERRORLEVEL% EQU 0 (
    echo ✅ Database seeded successfully!
    echo.
    echo You can now:
    echo 1. Start the servers: npm run dev
    echo 2. Visit http://localhost:3000
) else (
    echo ❌ Database seeding failed!
    echo.
    echo Make sure:
    echo - MongoDB is running
    echo - backend/.env file exists with MONGODB_URI
    echo.
)

pause

