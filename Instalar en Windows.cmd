@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0instalar.ps1" %*
set salida=%errorlevel%
if not defined CI pause
exit /b %salida%
