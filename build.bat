@echo off
rem Builds the standalone Windows app into the dist folder.
setlocal
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get the LTS version from https://nodejs.org and run this again.
  goto :fail
)

echo Installing build tools (first run takes a minute)...
call npm ci
if errorlevel 1 goto :fail

echo Building the standalone app...
call npm run dist:win
if errorlevel 1 goto :fail

echo.
echo Done. The app is in the dist folder:
dir /b dist\*.exe
if not defined CI pause
exit /b 0

:fail
echo.
echo Build failed. See the messages above.
if not defined CI pause
exit /b 1
