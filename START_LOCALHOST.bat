@echo off
cd /d "%~dp0"
echo Melancarkan Psikologi Penggerak Kehidupan (al-Nafs fi Tahrikiha al-Hayah) PWA di http://localhost:8100 ...
start "" http://localhost:8100/
python -m http.server 8100 --bind 127.0.0.1
pause
