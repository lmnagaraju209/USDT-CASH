@echo off
echo Starting USDT Cash Exchange with Docker...
echo.

REM Check if .env file exists
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo.
    echo IMPORTANT: Please edit .env file and set your HOST_IP address!
    echo Find your IP with: ipconfig
    echo.
    pause
)

echo Building and starting Docker containers...
docker-compose up --build

pause

