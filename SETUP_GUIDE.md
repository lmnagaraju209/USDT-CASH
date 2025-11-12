# Quick Setup Guide for USDT Cash Exchange

This guide will help you get the application running in just a few minutes.

> **⚠️ Check Requirements First:** See [PREREQUISITES.md](PREREQUISITES.md) for detailed version requirements

## Step-by-Step Setup

### 1. Install Prerequisites

#### Required Versions:
- **Node.js:** 18.17.0+ (includes npm 9.0.0+)
- **Expo CLI:** Latest version
- **System:** 4GB RAM, 5GB disk space

First, make sure you have Node.js installed. If not, download it from [nodejs.org](https://nodejs.org/)

**Verify your installation:**
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

Then install Expo CLI globally:
```bash
npm install -g expo-cli
```

### 2. Setup Backend

Open a terminal and run:

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

You should see: `Server is running on port 3000`

**Keep this terminal open!**

### 3. Setup Mobile App

Open a **NEW** terminal window and run:

```bash
# Navigate to mobile folder
cd mobile

# Install dependencies
npm install

# Start Expo
npm start
```

### 4. Configure API Connection

**IMPORTANT**: Before running the app, you need to update the API URL.

Open `mobile/src/config/api.js` and change the API_URL based on your setup:

#### Option A: Testing on Android Emulator
```javascript
const API_URL = 'http://10.0.2.2:3000/api';
```

#### Option B: Testing on iOS Simulator
```javascript
const API_URL = 'http://localhost:3000/api';
```

#### Option C: Testing on Real Device
1. Find your computer's IP address:
   - **Windows**: Open Command Prompt and type `ipconfig`
   - **Mac**: Open Terminal and type `ifconfig | grep "inet "`
   - **Linux**: Open Terminal and type `hostname -I`

2. Look for an IP like `192.168.1.xxx` or `10.0.0.xxx`

3. Update the API_URL:
```javascript
const API_URL = 'http://YOUR_IP_ADDRESS:3000/api';
// Example: const API_URL = 'http://192.168.1.100:3000/api';
```

### 5. Run the App

After Expo starts, you'll see a QR code. Choose one of these options:

#### Option A: Use Your Phone (Recommended)
1. Install **Expo Go** app from:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Open Expo Go and scan the QR code

3. The app will load on your phone!

#### Option B: Use Emulator/Simulator
- Press `a` in the Expo terminal to open Android emulator
- Press `i` in the Expo terminal to open iOS simulator

### 6. Test the App

1. **Register a new account**:
   - Enter your name, email, phone, and password
   - Optionally add a USDT wallet address
   - Click Register

2. **Create an order**:
   - Go to "Create Order" tab
   - Choose BUY or SELL
   - Enter USDT amount and rate
   - Add location and notes (optional)
   - Click Create Order

3. **Browse marketplace**:
   - Go to "Home" tab
   - See all available orders
   - Click on any order to view details

4. **Accept an order**:
   - Create a second account (or use a different device)
   - Browse orders and click "Accept"
   - View contact details to arrange the meeting

5. **Manage your orders**:
   - Go to "My Orders" tab
   - Update order status
   - Delete orders

6. **Update your profile**:
   - Go to "Profile" tab
   - Edit your information
   - Update wallet address

## Troubleshooting

### Backend won't start
- Make sure port 3000 is not in use
- Check if Node.js is properly installed: `node --version`

### Mobile app won't connect to backend
1. Make sure backend is running (check terminal)
2. Verify the API_URL in `mobile/src/config/api.js`
3. If using a real device:
   - Ensure phone and computer are on the same WiFi
   - Check if firewall is blocking port 3000
   - Try disabling firewall temporarily for testing

### Can't see icons in the app
- Stop Expo and restart with cache clear:
```bash
expo start -c
```

### Login/Register not working
- Check the Expo terminal for error messages
- Make sure backend is running
- Verify API_URL is correct

## Test Credentials

After registering, you can create multiple accounts to test the P2P functionality:

**User 1:**
- Email: alice@example.com
- Password: password123

**User 2:**
- Email: bob@example.com
- Password: password123

(You need to register these manually in the app)

## What's Next?

Once everything is working:

1. **Create multiple test orders** with different amounts and rates
2. **Test the accept order flow** with two different accounts
3. **Try updating order statuses** from pending to completed
4. **Update your profile** with wallet addresses
5. **Explore the order details** screen with contact information

## Production Deployment

This is a development setup. For production:

1. **Backend**:
   - Deploy to a cloud service (Heroku, AWS, DigitalOcean)
   - Use a production database (PostgreSQL, MySQL)
   - Add HTTPS/SSL
   - Set strong JWT_SECRET
   - Add rate limiting and security headers

2. **Mobile App**:
   - Build production APK/IPA
   - Submit to App Store / Play Store
   - Update API_URL to production backend

## Need Help?

- Check the main `README.md` for detailed documentation
- Review the code comments for implementation details
- Open an issue if you find bugs

---

Happy Trading! 🚀

