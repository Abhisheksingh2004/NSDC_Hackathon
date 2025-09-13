@echo off
echo Starting Resume Builder Frontend Development Server...

REM Check if node_modules exists
if not exist "node_modules" (
    echo Error: node_modules not found!
    echo Please run 'npm install' first to install dependencies.
    pause
    exit /b 1
)

REM Start the development server
echo Starting Vite development server...
echo Frontend will be available at: http://localhost:5173
echo Press Ctrl+C to stop the server
echo.
npm run dev
