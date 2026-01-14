@echo off
REM TechLifeCorp AI Assistant - Startup Script (Windows)
REM This script starts both backend and frontend servers

echo.
echo Starting TechLifeCorp AI Assistant...
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "backend\venv" (
    echo ERROR: Virtual environment not found!
    echo Please run setup first:
    echo   cd backend
    echo   python -m venv venv
    echo   venv\Scripts\activate
    echo   pip install -r requirements.txt
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "frontend\node_modules" (
    echo ERROR: Node modules not found!
    echo Please run setup first:
    echo   cd frontend
    echo   npm install
    pause
    exit /b 1
)

REM Check if .env exists
if not exist "backend\.env" (
    echo ERROR: .env file not found!
    echo Please create backend\.env with your OpenAI API key
    echo   cd backend
    echo   copy .env.example .env
    echo   (Edit .env and add your API key)
    pause
    exit /b 1
)

echo.
echo All checks passed!
echo.
echo Starting servers...
echo ========================================
echo.
echo Backend will start on: http://localhost:5000
echo Frontend will start on: http://localhost:3000
echo.
echo Press Ctrl+C to stop the servers
echo.

REM Start backend in new window
start "TechLifeCorp Backend" cmd /k "cd backend && venv\Scripts\activate && python app.py"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in new window
start "TechLifeCorp Frontend" cmd /k "cd frontend && npm start"

echo.
echo Servers started in separate windows!
echo Close the command windows to stop the servers.
echo.
pause
