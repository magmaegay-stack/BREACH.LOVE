@echo off
title breach.love - OSINT & CSINT Console
color 0F

echo ===================================================
echo             B R E A C H . L O V E
echo       Next-Gen Minimalist CSINT/OSINT Platform
echo ===================================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [!] Node.js non e' installato o non e' presente nel PATH.
    pause
    exit /b
)

if not exist "node_modules\" (
    echo [*] Installazione delle dipendenze in corso...
    call npm install
)

echo [*] Avvio del Backend OSINT Engine (Porta 5000)...
start "breach.love - Backend OSINT Engine" cmd /k "node server.js"

timeout /t 1 /nobreak >nul

echo [*] Avvio della UI Frontend Vite...
start "breach.love - Frontend UI" cmd /k "npx vite --bypass-lock"

timeout /t 2 /nobreak >nul
echo [*] Apertura browser in corso...
start http://localhost:5173

echo.
echo [OK] breach.love e' operativo!
echo.
pause
