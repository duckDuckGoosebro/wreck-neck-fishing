@echo off
rem Opens the game in its own window. Double-clicking index.html works too.
set "P=%~dp0index.html"
set "P=%P:\=/%"
set "P=%P: =%%20%"
start "" msedge --app="file:///%P%" --start-maximized
if errorlevel 1 start "" "%~dp0index.html"
