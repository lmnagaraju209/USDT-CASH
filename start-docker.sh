#!/bin/bash

echo "Starting USDT Cash Exchange with Docker..."
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo ""
    echo "IMPORTANT: Please edit .env file and set your HOST_IP address!"
    echo "Find your IP with: ifconfig or ip addr"
    echo ""
    read -p "Press enter to continue..."
fi

echo "Building and starting Docker containers..."
docker-compose up --build

