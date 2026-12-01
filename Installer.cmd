@echo off
rem Installe ou met a jour tout le necessaire sur ce PC Windows (relancable sans risque).
chcp 65001 >nul
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\setup.ps1"
echo.
pause
