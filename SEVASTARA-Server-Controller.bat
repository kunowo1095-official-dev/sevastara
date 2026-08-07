@echo off
title SEVASTARA Server Controller
cd /d "%~dp0"

echo Menghubungkan ke SEVASTARA Daemon Controller...

:: Check if port 4999 is already active (Listening)
netstat -ano | findstr LISTENING | findstr :4999 >nul
if %errorlevel% neq 0 (
    echo Daemon belum menyala. Memulai daemon di latar belakang...
    wscript.exe start-silent.vbs
    :: Wait 2 seconds for the server socket to open
    timeout /t 2 /nobreak >nul
) else (
    echo Daemon terdeteksi sudah aktif.
)

echo Membuka Panel Kontrol Server di web browser...
start http://localhost:4999
