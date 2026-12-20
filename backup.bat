@echo off
setlocal

echo ===================================================
echo   e-Jataka Full Project Backup (with .git history)
echo ===================================================
echo.

REM Project root (remove trailing backslash)
set "SRC_DIR=%~dp0"
if "%SRC_DIR:~-1%"=="\" set "SRC_DIR=%SRC_DIR:~0,-1%"

REM Reliable timestamp (YYYY-MM-DD_HH-mm-ss)
for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'"`) do set "STAMP=%%I"

REM Save backup outside the project folder so git status stays clean
for %%A in ("%SRC_DIR%\..") do set "PARENT_DIR=%%~fA"
set "BACKUP_ROOT=%PARENT_DIR%\e-Jataka-Backups"
set "DEST_DIR=%BACKUP_ROOT%\e-Jataka_%STAMP%"

echo Source      : "%SRC_DIR%"
echo Destination : "%DEST_DIR%"
echo.
echo Copying project files and .git history...
echo (Skipping rebuildable caches: node_modules, target, dist, .vite)
echo.

if not exist "%BACKUP_ROOT%" mkdir "%BACKUP_ROOT%"

robocopy "%SRC_DIR%" "%DEST_DIR%" /E /XD node_modules target dist .vite /R:2 /W:2 /NFL /NDL /NJH /NJS
set "RC=%ERRORLEVEL%"

echo.
if %RC% GEQ 8 (
    echo [ERROR] Backup failed with robocopy code %RC%.
) else (
    echo [SUCCESS] Backup completed safely!
    echo Saved at: "%DEST_DIR%"
)

echo.
pause
