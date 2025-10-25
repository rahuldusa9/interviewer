@echo off
echo Starting AI Interview Platform...
echo.

REM Start Backend
echo Starting Backend Server (Port 5000)...
start "Interview Platform - Backend" cmd /k "cd backend && npm run dev"

REM Wait a bit for backend to start
timeout /t 3 /nobreak >nul

REM Start Frontend
echo Starting Frontend (Port 3000)...
start "Interview Platform - Frontend" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Close this window to keep servers running
pause
