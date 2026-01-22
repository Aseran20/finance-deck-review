# PowerShell setup script to add poppler to PATH
# Usage: . .\.claude\skills\deck-analysis\scripts\setup-poppler.ps1

$POPPLER_PATH = "C:\tools\poppler\poppler-25.12.0\Library\bin"

if ($env:PATH -notlike "*$POPPLER_PATH*") {
    $env:PATH = "$POPPLER_PATH;$env:PATH"
    Write-Host "[INFO] Poppler added to PATH" -ForegroundColor Green
} else {
    Write-Host "[INFO] Poppler already in PATH" -ForegroundColor Yellow
}

# Test that it works
if (Get-Command pdftoppm -ErrorAction SilentlyContinue) {
    $version = (pdftoppm -v 2>&1 | Select-String "version" | ForEach-Object { $_.Line.Split()[2] })
    Write-Host "[OK] pdftoppm is available (version: $version)" -ForegroundColor Green
} else {
    Write-Host "[ERROR] pdftoppm not found. Check poppler installation." -ForegroundColor Red
    exit 1
}
