# Prerequisites & System Requirements

Complete list of requirements to run the USDT Cash Exchange application.

## 📋 Table of Contents

- [Option 1: Docker Setup (Recommended)](#option-1-docker-setup-recommended)
- [Option 2: Manual Setup](#option-2-manual-setup)
- [System Requirements](#system-requirements)
- [Version Compatibility](#version-compatibility)
- [Network Requirements](#network-requirements)
- [Installation Commands](#installation-commands)

---

## Option 1: Docker Setup (Recommended)

### Software Requirements

| Software | Minimum Version | Recommended Version | Download Link |
|----------|----------------|---------------------|---------------|
| **Docker Desktop** | 20.10.0+ | Latest (24.0+) | [docker.com](https://www.docker.com/products/docker-desktop) |
| **Docker Compose** | 1.29.0+ | Latest (2.20+) | Included with Docker Desktop |

### System Requirements

**Windows:**
- Windows 10 64-bit: Pro, Enterprise, or Education (Build 19041 or higher)
- WSL 2 enabled
- Hyper-V and Containers Windows features enabled
- 4GB RAM minimum (8GB recommended)
- 20GB free disk space

**Mac:**
- macOS 11 Big Sur or newer
- 4GB RAM minimum (8GB recommended)
- 20GB free disk space
- Apple Silicon (M1/M2) or Intel processor

**Linux:**
- 64-bit kernel and CPU support
- KVM virtualization support
- 4GB RAM minimum (8GB recommended)
- 20GB free disk space

### What Gets Installed Inside Containers

Docker handles all dependencies inside containers:
- ✅ Node.js (v18 - Alpine Linux)
- ✅ npm (v9.x - comes with Node)
- ✅ All project dependencies
- ✅ Expo CLI
- ✅ SQLite

**You don't need to install these on your host machine!**

---

## Option 2: Manual Setup

### Core Software Requirements

#### Node.js & npm

| Software | Minimum Version | Recommended Version | Tested Version |
|----------|----------------|---------------------|----------------|
| **Node.js** | 14.0.0 | 18.17.0+ | 18.19.0 |
| **npm** | 6.14.0 | 9.0.0+ | 10.2.3 |

**Download:** [nodejs.org](https://nodejs.org/)

**Verify Installation:**
```bash
node --version
# Should show: v18.x.x or v20.x.x

npm --version
# Should show: 9.x.x or 10.x.x
```

**Recommended: Use Node Version Manager**

**For Windows:**
- [nvm-windows](https://github.com/coreybutler/nvm-windows)
```bash
nvm install 18.19.0
nvm use 18.19.0
```

**For Mac/Linux:**
- [nvm](https://github.com/nvm-sh/nvm)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18.19.0
nvm use 18.19.0
```

#### Expo CLI

| Software | Minimum Version | Recommended Version |
|----------|----------------|---------------------|
| **Expo CLI** | 6.0.0+ | Latest | 

**Installation:**
```bash
npm install -g expo-cli

# Verify
expo --version
```

### Mobile Testing Requirements

#### Option A: Real Device (Recommended)

**iOS:**
- iPhone with iOS 13.0 or newer
- [Expo Go app](https://apps.apple.com/app/expo-go/id982107779) from App Store
- Same WiFi network as development machine

**Android:**
- Android phone with Android 5.0 (API 21) or newer
- [Expo Go app](https://play.google.com/store/apps/details?id=host.exp.exponent) from Play Store
- Same WiFi network as development machine

#### Option B: Emulator/Simulator

**Android Emulator:**
- Android Studio installed
- Android SDK (API level 21+)
- Android Virtual Device (AVD) configured
- 8GB RAM recommended

**iOS Simulator (Mac only):**
- Xcode 12.0 or newer
- macOS 11.0 Big Sur or newer
- Command Line Tools installed

---

## System Requirements

### Operating System Support

| OS | Minimum Version | Notes |
|----|----------------|-------|
| **Windows** | Windows 10 (64-bit) | WSL2 recommended for Docker |
| **macOS** | macOS 11 Big Sur | M1/M2 and Intel supported |
| **Linux** | Ubuntu 18.04, Debian 10, Fedora 32 | Most distributions supported |

### Hardware Requirements

#### Minimum Specs (Manual Setup)

- **CPU:** Dual-core processor
- **RAM:** 4GB
- **Disk:** 5GB free space
- **Network:** Active internet connection for initial setup

#### Recommended Specs

- **CPU:** Quad-core processor or better
- **RAM:** 8GB or more
- **Disk:** 20GB free space (for Docker)
- **Network:** Broadband internet connection

#### For Docker Setup

- **CPU:** Quad-core recommended
- **RAM:** 8GB minimum (Docker needs 4GB+)
- **Disk:** 20GB free space
- **Virtualization:** CPU virtualization enabled in BIOS

---

## Version Compatibility

### Project Dependencies (Automatically Installed)

#### Backend Dependencies

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "sqlite3": "^5.1.6",
  "body-parser": "^1.20.2",
  "dotenv": "^16.3.1"
}
```

**Node.js Compatibility:**
- ✅ Node.js 14.x
- ✅ Node.js 16.x
- ✅ Node.js 18.x (Recommended)
- ✅ Node.js 20.x

#### Mobile App Dependencies

```json
{
  "expo": "~49.0.0",
  "react": "18.2.0",
  "react-native": "0.72.6",
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/native-stack": "^6.9.17",
  "@react-navigation/bottom-tabs": "^6.5.11",
  "axios": "^1.6.2"
}
```

**Expo SDK:** 49.0.0  
**React Native:** 0.72.6  
**React:** 18.2.0

---

## Network Requirements

### Ports Used

| Port | Service | Required |
|------|---------|----------|
| **3000** | Backend API | Yes |
| **19000** | Expo DevTools | Yes (manual setup) |
| **19001** | Expo DevTools (alt) | Yes (manual setup) |
| **19002** | Expo Metro Bundler | Yes (manual setup) |

### Firewall Configuration

**Windows Firewall:**
- Allow Node.js through firewall
- Allow Expo through firewall
- Allow Docker through firewall (if using Docker)

**Mac/Linux:**
- Ensure ports 3000, 19000-19002 are not blocked

### Network Setup

**For Real Device Testing:**
- Development machine and mobile device must be on **same WiFi network**
- Some corporate/public WiFi networks block device-to-device communication
- Use personal hotspot or home WiFi for testing

---

## Installation Commands

### Check Current Versions

```bash
# Node.js version
node --version

# npm version
npm --version

# Check if npm is working
npm --help

# Check if Expo CLI is installed
expo --version

# Check Docker (if using Docker)
docker --version
docker-compose --version
```

### Install Node.js (if not installed)

**Windows:**
1. Download installer from [nodejs.org](https://nodejs.org/)
2. Run installer (includes npm)
3. Restart terminal
4. Verify: `node --version`

**Mac (using Homebrew):**
```bash
# Install Homebrew first (if needed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node@18

# Verify
node --version
npm --version
```

**Linux (Ubuntu/Debian):**
```bash
# Using NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node --version
npm --version
```

**Linux (Fedora):**
```bash
sudo dnf install nodejs
```

### Install Expo CLI

```bash
# Install globally
npm install -g expo-cli

# If permission error on Mac/Linux, use:
sudo npm install -g expo-cli

# Verify installation
expo --version
```

### Install Docker Desktop

**Windows:**
1. Download from [docker.com](https://www.docker.com/products/docker-desktop)
2. Install Docker Desktop
3. Enable WSL 2 if prompted
4. Restart computer
5. Start Docker Desktop
6. Verify: `docker --version`

**Mac:**
1. Download from [docker.com](https://www.docker.com/products/docker-desktop)
2. Install Docker Desktop
3. Start Docker Desktop
4. Verify: `docker --version`

**Linux (Ubuntu):**
```bash
# Install Docker
sudo apt-get update
sudo apt-get install docker.io docker-compose

# Add user to docker group
sudo usermod -aG docker $USER

# Restart and verify
docker --version
docker-compose --version
```

---

## Verification Checklist

### Before Starting (Docker Setup)

```bash
# Check Docker
✓ docker --version
✓ docker-compose --version
✓ docker ps  # Should run without error

# Check system resources
✓ At least 4GB RAM available
✓ At least 20GB disk space
✓ Ports 3000, 19000-19002 available
```

### Before Starting (Manual Setup)

```bash
# Check Node.js and npm
✓ node --version  # Should be 14.0.0 or higher
✓ npm --version   # Should be 6.14.0 or higher

# Check Expo CLI
✓ expo --version  # Should be installed

# Check ports
✓ Port 3000 available
✓ Ports 19000-19002 available

# Check network
✓ WiFi connected
✓ Internet connection active
```

---

## Quick Start Summary

### For Docker Setup:

**Requirements:**
- Docker Desktop 20.10.0+
- 4GB+ RAM
- 20GB disk space

**That's it!** Docker handles everything else.

### For Manual Setup:

**Requirements:**
- Node.js 18.17.0+ (includes npm 9.0.0+)
- Expo CLI (latest)
- 4GB+ RAM
- 5GB disk space
- Expo Go app on phone (for testing)

---

## Troubleshooting Prerequisites

### "node: command not found"

**Solution:** Node.js is not installed or not in PATH
```bash
# Reinstall Node.js from nodejs.org
# Or add to PATH (Windows):
# Control Panel → System → Advanced → Environment Variables
# Add C:\Program Files\nodejs to PATH
```

### "npm: command not found"

**Solution:** npm not installed (should come with Node.js)
```bash
# Reinstall Node.js (includes npm)
# Or install npm separately:
curl -L https://www.npmjs.com/install.sh | sh
```

### "expo: command not found"

**Solution:** Expo CLI not installed globally
```bash
npm install -g expo-cli

# If permission denied on Mac/Linux:
sudo npm install -g expo-cli
```

### "EACCES: permission denied" (npm)

**Solution:** npm permissions issue
```bash
# Mac/Linux - Fix npm permissions:
sudo chown -R $USER:$USER ~/.npm
sudo chown -R $USER:$USER /usr/local/lib/node_modules

# Or use nvm instead of global npm
```

### "Docker daemon is not running"

**Solution:** Docker Desktop not started
```bash
# Start Docker Desktop application
# Wait for it to fully start (whale icon in system tray)
# Then try again
```

### "Port 3000 already in use"

**Solution:** Another application using port 3000
```bash
# Windows - Find and kill process:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux - Find and kill process:
lsof -i :3000
kill -9 <PID>
```

---

## Recommended Setup

### Best Option for Each Use Case

**Learning/Testing:**
→ **Docker Setup** (easiest, most consistent)

**Development:**
→ **Manual Setup** (faster hot-reload, more control)

**Production:**
→ **Docker Setup** (containerized, scalable)

**Limited Resources:**
→ **Manual Setup** (uses less RAM)

---

## Additional Tools (Optional but Useful)

### Code Editors

- **VS Code** (Recommended) - [code.visualstudio.com](https://code.visualstudio.com/)
- **WebStorm** - [jetbrains.com/webstorm](https://www.jetbrains.com/webstorm/)

### API Testing

- **Postman** - [postman.com](https://www.postman.com/)
- **curl** - Built-in on Mac/Linux, or [curl.se](https://curl.se/) for Windows
- **HTTPie** - [httpie.io](https://httpie.io/)

### Database Viewing

- **DB Browser for SQLite** - [sqlitebrowser.org](https://sqlitebrowser.org/)
- **DBeaver** - [dbeaver.io](https://dbeaver.io/)

### Docker Management

- **Portainer** - [portainer.io](https://www.portainer.io/)
- **Docker Desktop** - Built-in GUI

---

## Quick Reference

### Minimum Versions

```
Node.js:  14.0.0+
npm:      6.14.0+
Expo:     6.0.0+
Docker:   20.10.0+ (if using Docker)
```

### Recommended Versions

```
Node.js:  18.19.0 (LTS)
npm:      10.2.3
Expo:     Latest
Docker:   24.0.0+ (if using Docker)
```

### Tested & Verified Versions

```
Node.js:  v18.19.0 ✓
npm:      10.2.3 ✓
Expo SDK: 49.0.0 ✓
Docker:   24.0.6 ✓
React Native: 0.72.6 ✓
```

---

## Support Matrix

| Platform | Node 14 | Node 16 | Node 18 | Node 20 |
|----------|---------|---------|---------|---------|
| Windows 10/11 | ✅ | ✅ | ✅ (Recommended) | ✅ |
| macOS 11+ | ✅ | ✅ | ✅ (Recommended) | ✅ |
| Ubuntu 18.04+ | ✅ | ✅ | ✅ (Recommended) | ✅ |
| Debian 10+ | ✅ | ✅ | ✅ (Recommended) | ✅ |
| Fedora 32+ | ✅ | ✅ | ✅ (Recommended) | ✅ |

---

## Final Checklist Before Installation

- [ ] Operating system meets minimum requirements
- [ ] At least 4GB RAM available
- [ ] At least 5GB disk space (20GB for Docker)
- [ ] Active internet connection
- [ ] Administrator/sudo access for installation
- [ ] Ports 3000, 19000-19002 available
- [ ] Firewall configured to allow required ports
- [ ] Mobile device on same WiFi (for testing)

---

**Ready to install?** See [SETUP_GUIDE.md](SETUP_GUIDE.md) for step-by-step instructions!

