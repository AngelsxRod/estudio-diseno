@echo off
rem estudio.cmd abrir  |  estudio.cmd exportar ...
setlocal
set "PATH=%~dp0.herramientas\node;%PATH%"
where node >nul 2>nul || (echo Falta instalar el estudio. Mira el README. & exit /b 1)
node "%~dp0scripts\estudio.js" %*
