@echo off
rem Ouvre Claude Code dans le dossier du depot.
rem (ce fichier ne doit pas s'appeler claude.cmd : il se relancerait lui-meme au lieu de lancer Claude Code)
chcp 65001 >nul
cd /d "%~dp0"
title Claude Code
set PYTHONUTF8=1
where claude.exe >nul 2>nul
if not errorlevel 1 (claude.exe) else (call claude)
if errorlevel 1 pause
