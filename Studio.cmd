@echo off
rem Lance le Studio (tableau de bord) et l'ouvre dans le navigateur. Fermer cette fenetre arrete le Studio.
chcp 65001 >nul
cd /d "%~dp0"
title Studio videos
set PYTHONUTF8=1
node studio\server.mjs --open
if errorlevel 1 pause
