# Backend Server Startup Script
Write-Host "Starting Vibe Commerce Backend..." -ForegroundColor Cyan
Set-Location backend
Write-Host "Starting Node server..." -ForegroundColor Green
node server.js
