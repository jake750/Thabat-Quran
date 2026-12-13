@echo off
setlocal
rem Thabat Quran (ثبات · قرآن): opens the app as its own window. Looks for Edge, then Chrome, then Brave.
rem Its data is kept apart from Thabat's (own storage keys and database), so both can live in the same browser profile.
set "APP=%~dp0Thabat-Quran.html"
set "B="
for %%P in (
  "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
  "%LocalAppData%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles%\BraveSoftware\Brave-Browser\Application\brave.exe"
  "%LocalAppData%\BraveSoftware\Brave-Browser\Application\brave.exe"
) do (
  if not defined B if exist %%P set "B=%%~P"
)

rem Always the same browser profile: the one Thabat chose (profile.txt), else the browser's "Default".
rem Without this the window opens in the profile of the last browser window used, where this app's data does not exist.
set "PROF=Default"
if exist "%LOCALAPPDATA%\Thabat\profile.txt" set /p PROF=<"%LOCALAPPDATA%\Thabat\profile.txt"

if defined B (
  start "" "%B%" --profile-directory="%PROF%" --app="%APP%" --window-size=1320,860
) else (
  start "" "%APP%"
)
endlocal
