@echo off
title Vinkalam Portfolio - Dev Server
color 0A

echo ============================================
echo   VINKALAM PORTFOLIO - Development Server
echo ============================================
echo.

:: Navigate to the PORTFOLIO directory
cd /d "%~dp0PORTFOLIO"

:: Check if node_modules exists
if not exist "node_modules\" (
    echo [*] node_modules not found. Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo         Make sure Node.js and npm are installed.
        echo         Download from: https://nodejs.org
        pause
        exit /b 1
    )
    echo.
    echo [OK] Dependencies installed successfully!
    echo.
) else (
    echo [OK] Dependencies already installed.
    echo.
)

echo [*] Starting Vite development server...
echo     Press Ctrl+C to stop the server.
echo ============================================
echo.

call npm run dev

pause
