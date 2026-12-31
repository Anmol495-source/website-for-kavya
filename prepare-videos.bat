@echo off
setlocal
set "ROOT=%~dp0"
if not exist "%ROOT%Videos\1.mp4" (
  echo I could not find Videos\1.mp4.
  echo First extract your supplied Videos.rar into this project folder.
  echo The archive should create a Videos folder containing 1.mp4 through 21.mp4.
  pause
  exit /b 1
)
for /l %%N in (1,1,21) do (
  if exist "%ROOT%Videos\%%N.mp4" (
    if not exist "%ROOT%assets\videos\%%N.mp4" (
      copy /y "%ROOT%Videos\%%N.mp4" "%ROOT%assets\videos\%%N.mp4" >nul
    ) else (
      echo Keeping project video %%N.mp4
    )
  ) else (
    echo Missing Videos\%%N.mp4
  )
)
echo.
echo Video files are ready. Open index.html to view the website.
pause
