$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not (Test-Path '.venv')) {
  python -m venv .venv
}
if (Test-Path '.venv\Scripts\python.exe') {
  & .\.venv\Scripts\python.exe -m pip install --upgrade pip
  & .\.venv\Scripts\python.exe -m pip install -r requirements.txt
  & .\.venv\Scripts\python.exe app.py
} else {
  Write-Host 'Python interpreter not found. Install Python 3.11+ and re-run this script.'
  exit 1
}
