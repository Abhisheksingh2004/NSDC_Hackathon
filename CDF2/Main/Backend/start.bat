@echo off
echo Starting Resume Builder Backend Server...

REM Check if virtual environment exists
if not exist "venv" (
    echo Error: Virtual environment not found!
    echo Please run 'install.bat' first to set up the environment.
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist ".env" (
    echo Warning: .env file not found!
    echo Please copy .env.example to .env and configure your API keys.
    echo.
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Set Flask environment variables
set FLASK_APP=app.py
set FLASK_ENV=development

REM Start the Flask server
echo Starting Flask development server...
echo Backend will be available at: http://127.0.0.1:5000
echo Press Ctrl+C to stop the server
echo.
python app.py
