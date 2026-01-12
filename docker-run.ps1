# Docker Run Script for Portfolio
# Usage: .\docker-run.ps1 [port]
# Example: .\docker-run.ps1 3001

param(
    [int]$Port = 3000
)

Write-Host "Building Docker image..." -ForegroundColor Cyan
docker build -t eyitope-portfolio .

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nStarting container on port $Port..." -ForegroundColor Green
    Write-Host "Access your app at: http://localhost:$Port" -ForegroundColor Yellow
    docker run -p ${Port}:3000 eyitope-portfolio
} else {
    Write-Host "Build failed!" -ForegroundColor Red
}
