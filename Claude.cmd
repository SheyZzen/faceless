@echo off
rem Ouvre Claude Code dans le dossier du depot.
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONUTF8=1
claude
