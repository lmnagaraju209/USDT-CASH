# Complete Installation Guide - USDT Cash Exchange

Step-by-step instructions to install all required software for the USDT Cash Exchange application.

## 📋 Table of Contents

- [Choose Your Setup Path](#choose-your-setup-path)
- [Path 1: Docker Setup](#path-1-docker-setup-recommended)
- [Path 2: Manual Setup](#path-2-manual-setup)
- [Verification Steps](#verification-steps)
- [Troubleshooting](#troubleshooting)

---

## Choose Your Setup Path

**Path 1: Docker Setup (Recommended for beginners)**
- Easier setup
- Consistent across all systems
- Requires: Docker Desktop only

**Path 2: Manual Setup (For developers)**
- More control
- Faster development
- Requires: Node.js, npm, Expo CLI

---

## Path 1: Docker Setup (Recommended)

### Step 1: Install Docker Desktop

#### Windows Installation

1. **Download Docker Desktop**
   - Go to: https://www.docker.com/products/docker-desktop
   - Click "Download for Windows"
   - File: `Docker Desktop Installer.exe`

2. **Run the Installer**
   ```
   - Double-click the downloaded file
   - Check "Use WSL 2 instead of Hyper-V" (recommended)
   - Click "OK"
   - Wait for installation to complete
   ```

3. **Restart Computer**
   ```
   Required for Docker to work properly
   ```

4. **Start Docker Desktop**
   ```
   - Find "Docker Desktop" in Start Menu
   - Click to start
   - Wait for "Docker Desktop is running" in system tray
   ```

5. **Accept Terms**
   ```
   - First-time users: Accept service agreement
   - Complete tutorial or skip
   ```

6. **Enable WSL 2 (if prompted)**
   ```powershell
   # Open PowerShell as Administrator
   wsl --install
   
   # Restart computer
   ```

#### macOS Installation

1. **Check Your Mac Type**
   ```
   Apple Menu → About This Mac
   - Apple Silicon (M1/M2) or Intel Chip?
   ```

2. **Download Docker Desktop**
   - Go to: https://www.docker.com/products/docker-desktop
   - Choose:
     - "Mac with Apple chip" (M1/M2)
     - "Mac with Intel chip" (Intel)
   - File: `Docker.dmg`

3. **Install Docker**
   ```
   - Open the downloaded Docker.dmg file
   - Drag Docker icon to Applications folder
   - Eject the Docker.dmg
   ```

4. **Start Docker Desktop**
   ```
   - Open Applications folder
   - Double-click Docker
   - Click "Open" if security prompt appears
   ```

5. **Grant Permissions**
   ```
   - Enter your password when prompted
   - Click "OK" for privileged access
   ```

6. **Wait for Docker to Start**
   ```
   - Look for Docker whale icon in menu bar
   - Icon should be steady (not animated) when ready
   ```

#### Linux Installation (Ubuntu/Debian)

1. **Update Package Index**
   ```bash
   sudo apt-get update
   ```

2. **Install Prerequisites**
   ```bash
   sudo apt-get install -y \
       apt-transport-https \
       ca-certificates \
       curl \
       gnupg \
       lsb-release
   ```

3. **Add Docker's Official GPG Key**
   ```bash
   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
   ```

4. **Set Up Repository**
   ```bash
   echo \
     "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu \
     $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
   ```

5. **Install Docker Engine**
   ```bash
   sudo apt-get update
   sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
   ```

6. **Start Docker Service**
   ```bash
   sudo systemctl start docker
   sudo systemctl enable docker
   ```

7. **Add User to Docker Group**
   ```bash
   sudo usermod -aG docker $USER
   
   # Log out and log back in for this to take effect
   ```

#### Linux Installation (Fedora)

1. **Install Docker**
   ```bash
   sudo dnf -y install dnf-plugins-core
   sudo dnf config-manager --add-repo https://download.docker.com/linux/fedora/docker-ce.repo
   sudo dnf install docker-ce docker-ce-cli containerd.io docker-compose-plugin
   ```

2. **Start Docker**
   ```bash
   sudo systemctl start docker
   sudo systemctl enable docker
   sudo usermod -aG docker $USER
   ```

### Step 2: Verify Docker Installation

Open terminal/command prompt and run:

```bash
# Check Docker version
docker --version
```
**Expected output:** `Docker version 24.0.6, build...` (or similar)

```bash
# Check Docker Compose version
docker-compose --version
```
**Expected output:** `Docker Compose version v2.20.0` (or similar)

```bash
# Test Docker
docker run hello-world
```
**Expected output:** `Hello from Docker!` message

### Step 3: Install Expo Go on Mobile Device

#### For iPhone/iPad
1. Open **App Store**
2. Search for **"Expo Go"**
3. Install the app
4. Open the app (no account needed)

#### For Android
1. Open **Google Play Store**
2. Search for **"Expo Go"**
3. Install the app
4. Open the app (no account needed)

### ✅ Docker Setup Complete!

You can now skip to [Run the Application](#run-the-application-docker) section.

---

## Path 2: Manual Setup

### Step 1: Install Node.js and npm

#### Windows Installation

1. **Download Node.js**
   - Go to: https://nodejs.org/
   - Click "Download Node.js (LTS)" - Recommended version 18.x
   - File: `node-v18.x.x-x64.msi`

2. **Run the Installer**
   ```
   - Double-click the downloaded .msi file
   - Click "Next"
   - Accept license agreement
   - Choose installation location (default is fine)
   - Select "Automatically install necessary tools" checkbox
   - Click "Next" then "Install"
   - Wait for installation to complete
   - Click "Finish"
   ```

3. **Restart Computer**
   ```
   Important: This ensures Node.js is in your PATH
   ```

4. **Verify Installation**
   ```powershell
   # Open Command Prompt or PowerShell
   node --version
   # Expected: v18.19.0 or similar
   
   npm --version
   # Expected: 10.2.3 or similar
   ```

#### macOS Installation (Method 1: Official Installer)

1. **Download Node.js**
   - Go to: https://nodejs.org/
   - Click "Download Node.js (LTS)" - version 18.x
   - File: `node-v18.x.x.pkg`

2. **Run the Installer**
   ```
   - Double-click the downloaded .pkg file
   - Click "Continue"
   - Accept license
   - Click "Install"
   - Enter your password
   - Wait for installation
   - Click "Close"
   ```

3. **Verify Installation**
   ```bash
   # Open Terminal
   node --version
   # Expected: v18.19.0 or similar
   
   npm --version
   # Expected: 10.2.3 or similar
   ```

#### macOS Installation (Method 2: Using Homebrew - Recommended)

1. **Install Homebrew (if not installed)**
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install Node.js**
   ```bash
   brew install node@18
   ```

3. **Link Node.js**
   ```bash
   brew link node@18
   ```

4. **Verify Installation**
   ```bash
   node --version
   npm --version
   ```

#### Linux Installation (Ubuntu/Debian)

1. **Using NodeSource Repository (Recommended)**
   ```bash
   # Download and execute setup script
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   
   # Install Node.js
   sudo apt-get install -y nodejs
   ```

2. **Verify Installation**
   ```bash
   node --version
   # Expected: v18.x.x
   
   npm --version
   # Expected: 9.x.x or 10.x.x
   ```

#### Linux Installation (Fedora)

1. **Install Node.js**
   ```bash
   sudo dnf install nodejs
   ```

2. **Verify Installation**
   ```bash
   node --version
   npm --version
   ```

#### Alternative: Using NVM (Node Version Manager)

**For Windows:**
1. **Download nvm-windows**
   - Go to: https://github.com/coreybutler/nvm-windows/releases
   - Download `nvm-setup.exe`
   - Run installer

2. **Install Node.js with NVM**
   ```powershell
   nvm install 18.19.0
   nvm use 18.19.0
   node --version
   ```

**For macOS/Linux:**
1. **Install NVM**
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
   
   # Restart terminal or run:
   source ~/.bashrc
   # or
   source ~/.zshrc
   ```

2. **Install Node.js with NVM**
   ```bash
   nvm install 18.19.0
   nvm use 18.19.0
   nvm alias default 18.19.0
   node --version
   ```

### Step 2: Install Expo CLI

#### All Operating Systems

1. **Install Expo CLI Globally**
   ```bash
   npm install -g expo-cli
   ```

   **If permission error on Mac/Linux:**
   ```bash
   sudo npm install -g expo-cli
   ```

2. **Verify Installation**
   ```bash
   expo --version
   ```
   **Expected output:** Version number (e.g., `6.3.10`)

3. **If "expo: command not found" Error**
   
   **Windows:**
   ```powershell
   # Check npm global path
   npm config get prefix
   # Add this path to System Environment Variables
   ```

   **Mac/Linux:**
   ```bash
   # Add to ~/.bashrc or ~/.zshrc
   export PATH=$PATH:$(npm config get prefix)/bin
   
   # Reload
   source ~/.bashrc  # or ~/.zshrc
   ```

### Step 3: Install Expo Go on Mobile Device

Same as Docker setup - install Expo Go from App Store (iOS) or Play Store (Android).

### ✅ Manual Setup Complete!

Continue to [Run the Application](#run-the-application-manual) section.

---

## Verification Steps

### Check All Versions

Open your terminal/command prompt and run these commands:

#### For Docker Setup

```bash
# 1. Check Docker
docker --version
```
**✅ Expected:** `Docker version 20.10.0` or higher

```bash
# 2. Check Docker Compose
docker-compose --version
```
**✅ Expected:** `Docker Compose version 1.29.0` or higher

```bash
# 3. Test Docker
docker run hello-world
```
**✅ Expected:** Success message from Docker

```bash
# 4. Check Docker is running
docker ps
```
**✅ Expected:** Empty table or list of containers (no error)

#### For Manual Setup

```bash
# 1. Check Node.js
node --version
```
**✅ Expected:** `v18.0.0` or higher (e.g., `v18.19.0`)

```bash
# 2. Check npm
npm --version
```
**✅ Expected:** `9.0.0` or higher (e.g., `10.2.3`)

```bash
# 3. Check Expo CLI
expo --version
```
**✅ Expected:** Version number (e.g., `6.3.10`)

```bash
# 4. Test npm
npm --help
```
**✅ Expected:** Help menu with npm commands

```bash
# 5. Check npm global path
npm config get prefix
```
**✅ Expected:** A file path (e.g., `/usr/local` or `C:\Users\...\AppData\Roaming\npm`)

---

## Run the Application (Docker)

### Step 1: Navigate to Project Directory

```bash
cd path/to/USDT_CASH
```

### Step 2: Start Docker Containers

**Windows:**
```bash
# Double-click:
start-docker.bat
```

**Mac/Linux:**
```bash
# Make executable
chmod +x start-docker.sh

# Run
./start-docker.sh
```

**Or use Docker Compose directly:**
```bash
docker-compose up --build
```

### Step 3: Configure IP Address

1. **Find your computer's IP address:**

   **Windows:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., `192.168.1.100`)

   **Mac:**
   ```bash
   ifconfig | grep "inet "
   ```
   Look for IP like `192.168.1.100` (not 127.0.0.1)

   **Linux:**
   ```bash
   ip addr show
   # or
   hostname -I
   ```

2. **Edit `.env` file:**
   ```env
   HOST_IP=192.168.1.100  # Replace with your IP
   ```

3. **Restart containers:**
   ```bash
   docker-compose down
   docker-compose up
   ```

### Step 4: Access Application

- **Backend API:** http://localhost:3000
- **Mobile App:** Scan QR code in terminal with Expo Go

---

## Run the Application (Manual)

### Step 1: Navigate to Project Directory

```bash
cd path/to/USDT_CASH
```

### Step 2: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install mobile dependencies
cd ../mobile
npm install
```

### Step 3: Start Backend

**Open Terminal 1:**
```bash
cd backend
npm start
```

**Expected output:**
```
Server is running on port 3000
Connected to SQLite database
```

**Keep this terminal open!**

### Step 4: Start Mobile App

**Open Terminal 2:**
```bash
cd mobile
npm start
```

**Expected output:**
```
Starting Metro Bundler...
› Metro waiting on exp://192.168.x.x:19000
› Scan the QR code above with Expo Go
```

### Step 5: Update API Configuration

Edit `mobile/src/config/api.js`:

```javascript
// For Android Emulator
const API_URL = 'http://10.0.2.2:3000/api';

// For iOS Simulator
const API_URL = 'http://localhost:3000/api';

// For Real Device (replace with your computer's IP)
const API_URL = 'http://192.168.1.100:3000/api';
```

### Step 6: Open on Mobile Device

1. **Open Expo Go app** on your phone
2. **Scan the QR code** shown in Terminal 2
3. **Wait for app to load**

---

## Troubleshooting

### Node.js Issues

**Problem:** `node: command not found`

**Solution:**
```bash
# Check if Node.js is installed
which node  # Mac/Linux
where node  # Windows

# If not found, reinstall Node.js
# Make sure to restart terminal after installation
```

**Problem:** npm version too old

**Solution:**
```bash
# Update npm
npm install -g npm@latest

# Verify
npm --version
```

### Expo CLI Issues

**Problem:** `expo: command not found`

**Solution:**
```bash
# Reinstall Expo CLI
npm install -g expo-cli

# If permission error (Mac/Linux):
sudo npm install -g expo-cli

# Verify
expo --version
```

**Problem:** EACCES permission error

**Solution (Mac/Linux):**
```bash
# Fix npm permissions
sudo chown -R $USER:$USER ~/.npm
sudo chown -R $USER:$USER /usr/local/lib/node_modules

# Or use nvm instead
```

### Docker Issues

**Problem:** "Docker daemon is not running"

**Solution:**
```
1. Start Docker Desktop application
2. Wait for it to fully start (check system tray icon)
3. Try command again
```

**Problem:** "Cannot connect to Docker daemon"

**Solution (Linux):**
```bash
# Start Docker service
sudo systemctl start docker

# Enable on boot
sudo systemctl enable docker

# Add user to docker group
sudo usermod -aG docker $USER

# Log out and log back in
```

**Problem:** Port 3000 already in use

**Solution:**

**Windows:**
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill process (replace PID)
kill -9 <PID>
```

### Network Issues

**Problem:** Mobile app can't connect to backend

**Solution:**
1. Ensure device and computer on same WiFi
2. Check firewall allows port 3000
3. Verify IP address in config is correct
4. Try disabling firewall temporarily for testing

**Problem:** Can't scan QR code

**Solution:**
1. Use tunnel mode (default in Docker setup)
2. Or manually enter URL in Expo Go app
3. Make sure phone camera permissions enabled

---

## Post-Installation Checklist

After installation, verify everything works:

### Docker Setup Checklist

- [ ] Docker Desktop is running
- [ ] `docker --version` shows version 20.10.0+
- [ ] `docker-compose --version` shows version 1.29.0+
- [ ] `docker ps` runs without error
- [ ] `.env` file has correct HOST_IP
- [ ] Expo Go installed on mobile device
- [ ] Device on same WiFi as computer

### Manual Setup Checklist

- [ ] `node --version` shows v18.0.0+
- [ ] `npm --version` shows 9.0.0+
- [ ] `expo --version` shows a version number
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Mobile dependencies installed (`mobile/node_modules` exists)
- [ ] Backend starts without errors
- [ ] Mobile app starts and shows QR code
- [ ] Expo Go installed on mobile device
- [ ] API URL configured correctly in `mobile/src/config/api.js`

---

## Quick Reference Commands

### Docker Commands
```bash
# Start
docker-compose up --build

# Stop
docker-compose down

# View logs
docker-compose logs -f

# Restart
docker-compose restart
```

### Manual Setup Commands
```bash
# Install all dependencies
cd backend && npm install
cd ../mobile && npm install

# Start backend
cd backend && npm start

# Start mobile (new terminal)
cd mobile && npm start
```

### Verification Commands
```bash
# Check versions
node --version
npm --version
expo --version
docker --version
docker-compose --version

# Test backend
curl http://localhost:3000
```

---

## Next Steps

After successful installation:

1. **Test the API:**
   ```bash
   curl http://localhost:3000
   ```

2. **Register a test user** via the mobile app

3. **Create test orders** and explore features

4. **Read the documentation:**
   - [README.md](README.md) - Complete guide
   - [API_TESTING.md](API_TESTING.md) - API examples
   - [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup

---

## Getting Help

If you encounter issues:

1. **Check this guide's troubleshooting section**
2. **Review [PREREQUISITES.md](PREREQUISITES.md)** for requirements
3. **Check [DOCKER_GUIDE.md](DOCKER_GUIDE.md)** for Docker-specific help
4. **Verify all versions** meet minimum requirements

---

## Summary

You've successfully installed:

**Docker Setup:**
✅ Docker Desktop
✅ Docker Compose
✅ Expo Go mobile app

**Manual Setup:**
✅ Node.js (v18+)
✅ npm (v9+)
✅ Expo CLI
✅ Expo Go mobile app

**You're ready to start building!** 🚀

