@echo off
title SkyNet Solusindo Website Server
echo ========================================================
echo   Menjalankan Server Website SkyNet Solusindo...
echo ========================================================
echo.
echo URL Akses: http://localhost:3000
echo Tekan Ctrl+C untuk menghentikan server kapan saja.
echo.

set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"

start http://localhost:3000
npm run dev -- --host 127.0.0.1 --port 3000
pause

