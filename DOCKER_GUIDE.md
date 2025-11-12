# Docker Setup Guide for USDT Cash Exchange

This guide explains how to run the USDT Cash Exchange application using Docker containers.

## Prerequisites

- Docker Desktop installed ([Download here](https://www.docker.com/products/docker-desktop))
- Docker Compose (included with Docker Desktop)
- At least 4GB RAM available for Docker
- Port 3000 and 19000-19002 available

## Quick Start

### Windows

1. **Start Docker Desktop** (make sure it's running)

2. **Double-click** `start-docker.bat`

3. **Edit `.env` file** that was created:
   - Find your IP address: Run `ipconfig` in Command Prompt
   - Look for "IPv4 Address" (e.g., 192.168.1.100)
   - Update `HOST_IP` in `.env` file

4. **Restart containers**: Run `start-docker.bat` again

5. **Access the app**:
   - Backend API: `http://localhost:3000`
   - Mobile App: Scan QR code shown in terminal with Expo Go

### Mac/Linux

1. **Make scripts executable**:
```bash
chmod +x start-docker.sh stop-docker.sh
```

2. **Start containers**:
```bash
./start-docker.sh
```

3. **Edit `.env` file**:
```bash
# Find your IP
ifconfig | grep "inet "
# or
ip addr show

# Edit .env file
nano .env
# Update HOST_IP with your IP address
```

4. **Restart containers**:
```bash
./stop-docker.sh
./start-docker.sh
```

5. **Access the app**:
   - Backend API: `http://localhost:3000`
   - Mobile App: Scan QR code with Expo Go

## Manual Docker Commands

### Start All Services

```bash
# Build and start in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f
```

### Start Individual Services

```bash
# Start only backend
docker-compose up backend

# Start only mobile
docker-compose up mobile
```

### Stop Services

```bash
# Stop all containers
docker-compose down

# Stop and remove volumes (deletes database!)
docker-compose down -v
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f mobile
```

### Rebuild Containers

```bash
# Rebuild all
docker-compose build

# Rebuild specific service
docker-compose build backend
docker-compose build mobile
```

## Container Architecture

```
┌─────────────────────────────────────┐
│     Docker Host Machine             │
│                                     │
│  ┌──────────────────────────────┐  │
│  │   usdt-cash-network          │  │
│  │                              │  │
│  │  ┌────────────────────┐     │  │
│  │  │  Backend Container │     │  │
│  │  │  - Node.js API     │     │  │
│  │  │  - SQLite DB       │     │  │
│  │  │  - Port 3000       │     │  │
│  │  └────────────────────┘     │  │
│  │           ↕                  │  │
│  │  ┌────────────────────┐     │  │
│  │  │  Mobile Container  │     │  │
│  │  │  - Expo Dev Server │     │  │
│  │  │  - Ports 19000+    │     │  │
│  │  └────────────────────┘     │  │
│  │                              │  │
│  └──────────────────────────────┘  │
│              ↕                      │
│    Ports exposed to host           │
│    3000, 19000, 19001, 19002       │
└─────────────────────────────────────┘
             ↕
    Your Mobile Device
    (Expo Go App)
```

## Configuration

### Environment Variables

Edit `.env` file in project root:

```env
# Backend
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development

# Docker
HOST_IP=192.168.1.100  # Your computer's IP address
```

### Finding Your IP Address

**Windows:**
```cmd
ipconfig
```
Look for "IPv4 Address" under your active network adapter.

**Mac:**
```bash
ifconfig | grep "inet "
```

**Linux:**
```bash
ip addr show
```

Look for the IP address that's not `127.0.0.1`.

## Volumes and Data Persistence

### Database Storage

The backend database is persisted using Docker volumes:

```yaml
volumes:
  - ./backend/data:/app/data
```

This means your database is stored in `backend/data/` on your host machine and persists even when containers are stopped.

### Development Mode

In development mode, source code is mounted as volumes:

```yaml
volumes:
  - ./backend:/app
  - ./mobile:/app
  - /app/node_modules  # Prevents overwriting
```

This enables hot-reloading - changes to your code are immediately reflected in the containers.

## Production Deployment

For production, use the production docker-compose file:

```bash
# Production mode (backend only)
docker-compose -f docker-compose.prod.yml up -d

# With custom environment
JWT_SECRET=super-secret-key docker-compose -f docker-compose.prod.yml up -d
```

### Production Differences

- No source code mounting (smaller image)
- Optimized Node.js production mode
- Better logging configuration
- Always restart policy
- More secure environment variables

## Connecting Mobile App to Backend

The mobile app needs to connect to the backend API. Update `mobile/src/config/api.js`:

### If using Docker

```javascript
// Use your HOST_IP from .env
const API_URL = 'http://YOUR_HOST_IP:3000/api';

// Example
const API_URL = 'http://192.168.1.100:3000/api';
```

### If testing on real device

Make sure:
1. ✅ Your device is on the same WiFi network
2. ✅ Docker containers are running
3. ✅ Firewall allows connections on port 3000
4. ✅ HOST_IP is correct in `.env`

## Troubleshooting

### Port Already in Use

**Error:** `Bind for 0.0.0.0:3000 failed: port is already allocated`

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Cannot Connect to Backend

1. **Check if containers are running:**
```bash
docker-compose ps
```

2. **Check backend logs:**
```bash
docker-compose logs backend
```

3. **Test backend directly:**
```bash
curl http://localhost:3000
```

4. **Verify HOST_IP in `.env`:**
```bash
cat .env | grep HOST_IP
```

### Mobile App Can't See QR Code

**Solution:** Use tunnel mode (already configured in Dockerfile)
```bash
# Expo tunnel automatically creates a public URL
# QR code will work from any device
```

### Database Not Persisting

**Check volume mount:**
```bash
docker-compose down
ls backend/data/  # Should see usdt_cash.db
docker-compose up -d
```

### Permission Issues (Linux/Mac)

```bash
# Fix ownership of volumes
sudo chown -R $USER:$USER backend/data
sudo chown -R $USER:$USER mobile
```

### Container Won't Start

**View detailed logs:**
```bash
docker-compose up --no-start
docker-compose logs backend
docker-compose logs mobile
```

**Rebuild from scratch:**
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

## Docker Commands Reference

### Container Management

```bash
# List running containers
docker-compose ps

# List all containers
docker ps -a

# Stop containers
docker-compose stop

# Start stopped containers
docker-compose start

# Restart containers
docker-compose restart

# Remove containers
docker-compose rm
```

### Image Management

```bash
# List images
docker images

# Remove unused images
docker image prune

# Remove specific image
docker rmi usdt-cash_backend
docker rmi usdt-cash_mobile
```

### Volume Management

```bash
# List volumes
docker volume ls

# Inspect volume
docker volume inspect usdt_cash_backend-data

# Remove unused volumes
docker volume prune

# Remove specific volume (DELETES DATA!)
docker volume rm usdt_cash_backend-data
```

### System Cleanup

```bash
# Remove all stopped containers, unused networks, dangling images
docker system prune

# Remove everything including volumes (DELETES DATA!)
docker system prune -a --volumes
```

## Health Checks

The backend container includes a health check:

```bash
# Check health status
docker-compose ps

# View health check logs
docker inspect usdt-cash-backend --format='{{json .State.Health}}'
```

Health check pings the API every 30 seconds to ensure it's running.

## Development Workflow

### Making Code Changes

1. **Edit files** on your host machine
2. **Changes are automatically reflected** in containers (hot reload)
3. **No need to rebuild** for code changes

### Installing New Dependencies

```bash
# Backend
docker-compose exec backend npm install <package-name>

# Mobile
docker-compose exec mobile npm install <package-name>

# Then rebuild
docker-compose build
```

### Accessing Container Shell

```bash
# Backend shell
docker-compose exec backend sh

# Mobile shell
docker-compose exec mobile sh
```

### Running Commands Inside Container

```bash
# Run npm commands
docker-compose exec backend npm run <script>

# Run database migrations (when implemented)
docker-compose exec backend npm run migrate
```

## Performance Optimization

### For Development

```bash
# Use BuildKit for faster builds
COMPOSE_DOCKER_CLI_BUILD=1 DOCKER_BUILDKIT=1 docker-compose build
```

### For Production

```bash
# Multi-stage builds (already implemented)
# Use production dependencies only
# Optimize layer caching
```

## Security Best Practices

1. **Change JWT_SECRET** in production
2. **Don't commit `.env` file** to Git
3. **Use secrets management** for production
4. **Update base images** regularly
5. **Scan for vulnerabilities:**
```bash
docker scan usdt-cash_backend
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Docker Build

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build backend
        run: docker build ./backend
      - name: Build mobile
        run: docker build ./mobile
```

## Monitoring

### View Resource Usage

```bash
# Real-time stats
docker stats

# Specific container
docker stats usdt-cash-backend
```

### Logs Management

```bash
# Follow logs
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100

# Since specific time
docker-compose logs --since 2023-01-01T00:00:00
```

## Backup and Restore

### Backup Database

```bash
# Backup database file
cp backend/data/usdt_cash.db backend/data/usdt_cash.db.backup

# Or use docker cp
docker cp usdt-cash-backend:/app/data/usdt_cash.db ./backup.db
```

### Restore Database

```bash
# Restore from backup
cp backend/data/usdt_cash.db.backup backend/data/usdt_cash.db

# Restart backend
docker-compose restart backend
```

## Scaling (Future)

When ready to scale:

```bash
# Run multiple backend instances
docker-compose up --scale backend=3

# Use load balancer (nginx)
# See ARCHITECTURE.md for details
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [Expo in Docker](https://docs.expo.dev/)
- Main Project: [README.md](README.md)
- Architecture: [ARCHITECTURE.md](ARCHITECTURE.md)

## Summary

Docker provides:
- ✅ Consistent environment across machines
- ✅ Easy setup and deployment
- ✅ Isolated dependencies
- ✅ Production-ready containers
- ✅ Simple scaling options

**Ready to run?** Use `start-docker.bat` (Windows) or `./start-docker.sh` (Mac/Linux)!

