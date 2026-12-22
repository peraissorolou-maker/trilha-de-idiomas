@echo off
cd /d "%~dp0"
echo Abrindo o app em http://localhost:8765  (feche esta janela para encerrar)
start "" http://localhost:8765
python -m http.server 8765 --bind 127.0.0.1
if errorlevel 1 (
  echo Python nao encontrado: abrindo o arquivo direto.
  start "" index.html
  pause
)
