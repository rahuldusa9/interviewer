@echo off
echo ========================================
echo AI Interview Platform - Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/6] Node.js detected: 
node --version
echo.

REM Backend Setup
echo [2/6] Setting up Backend...
cd backend
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed
)

REM Check if .env exists
if not exist .env (
    echo Creating backend .env file...
    copy .env.example .env
    echo.
    echo IMPORTANT: Please edit backend\.env and add:
    echo  - Your MongoDB connection string
    echo  - Your Gemini API key
    echo.
    pause
)

cd ..
echo.

REM Frontend Setup
echo [3/6] Setting up Frontend...
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo Frontend dependencies already installed
)

REM Check if frontend .env exists
if not exist .env (
    echo Creating frontend .env file...
    echo VITE_API_BASE_URL=http://localhost:5000 > .env
    echo Frontend .env created
)

echo.
echo [4/6] Setup Complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo.
echo 1. Make sure MongoDB is running
echo.
echo 2. Edit backend\.env with your:
echo    - MongoDB connection string
echo    - Gemini API key
echo.
echo 3. Run: npm run setup:seed (to add sample data)
echo.
echo 4. Run: npm run dev:all (to start both servers)
echo.
echo Or manually:
echo    - Backend: cd backend ^&^& npm run dev
echo    - Frontend: npm run dev
echo.
echo ========================================
pause
