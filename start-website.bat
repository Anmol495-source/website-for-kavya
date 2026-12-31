@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "Memory Archive Server" /min py -m http.server 8000
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "Memory Archive Server" /min python -m http.server 8000
  ) else (
    echo Python was not found. You can still try opening index.html directly.
    pause
    exit /b 1
  )
)
timeout /t 2 >nul
start "" http://localhost:8000
