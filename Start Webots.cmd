@echo off
setlocal
cd /d "%~dp0"
set "PYTHONDONTWRITEBYTECODE=1"
if exist ".venv\Scripts\python.exe" (
  set "PATH=%CD%\.venv\Scripts;%PATH%"
  set "PYTHONPATH=%CD%\.venv\Lib\site-packages;%PYTHONPATH%"
)
if not defined WEBOTS_HOME set "WEBOTS_HOME=%ProgramFiles%\Webots"
set "EXE=%WEBOTS_HOME%\msys64\ucrt64\bin\webots.exe"
if not exist "%EXE%" set "EXE=%WEBOTS_HOME%\msys64\mingw64\bin\webots.exe"
if not exist "%EXE%" set "EXE=%WEBOTS_HOME%\webots.exe"
if not exist "%EXE%" (
  echo Set WEBOTS_HOME or open worlds\Home.wbt in Webots.
  echo Start preview.cmd also runs without Webots.
  pause
  exit /b 1
)
echo Keep this window open. Press Ctrl+C here to stop Hearth.
python -B -u run.py --webots "%EXE%"
if errorlevel 1 pause
