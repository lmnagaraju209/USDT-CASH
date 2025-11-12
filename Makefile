# Makefile for USDT Cash Exchange

.PHONY: help docker-up docker-down docker-build docker-logs install-backend install-mobile start-backend start-mobile

help:
	@echo "USDT Cash Exchange - Available Commands:"
	@echo ""
	@echo "Docker Commands:"
	@echo "  make docker-up       - Start all services with Docker"
	@echo "  make docker-down     - Stop all Docker services"
	@echo "  make docker-build    - Build Docker images"
	@echo "  make docker-logs     - View Docker logs"
	@echo "  make docker-restart  - Restart Docker services"
	@echo ""
	@echo "Manual Setup:"
	@echo "  make install         - Install all dependencies"
	@echo "  make install-backend - Install backend dependencies"
	@echo "  make install-mobile  - Install mobile dependencies"
	@echo ""
	@echo "Development:"
	@echo "  make dev             - Start backend and mobile (requires 2 terminals)"
	@echo "  make start-backend   - Start backend server"
	@echo "  make start-mobile    - Start mobile app"
	@echo ""
	@echo "Cleanup:"
	@echo "  make clean           - Clean node_modules and caches"
	@echo "  make docker-clean    - Remove Docker containers and volumes"

# Docker Commands
docker-up:
	docker-compose up -d --build

docker-down:
	docker-compose down

docker-build:
	docker-compose build

docker-logs:
	docker-compose logs -f

docker-restart:
	docker-compose restart

docker-clean:
	docker-compose down -v
	docker system prune -f

# Installation
install: install-backend install-mobile

install-backend:
	cd backend && npm install

install-mobile:
	cd mobile && npm install

# Development
start-backend:
	cd backend && npm start

start-mobile:
	cd mobile && npm start

dev:
	@echo "Starting backend and mobile..."
	@echo "Open another terminal and run: make start-mobile"
	make start-backend

# Cleanup
clean:
	rm -rf backend/node_modules
	rm -rf mobile/node_modules
	rm -rf backend/.expo
	rm -rf mobile/.expo

