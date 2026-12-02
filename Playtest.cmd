@echo off
cd /d "%~dp0"
node build.mjs && node serve.mjs --open
if errorlevel 1 pause
