# USDT Cash Exchange Platform

A mobile application for peer-to-peer USDT (cryptocurrency) and cash exchange. Users can place buy/sell orders and arrange in-person meetings to complete the exchange.

## Features

### User Features
- **User Authentication**: Secure registration and login system
- **Order Management**: Create buy or sell orders for USDT
- **Marketplace**: Browse available orders from other users
- **Order Details**: View complete information about each order
- **Contact Information**: Easy access to contact order creators via call or email
- **Status Tracking**: Update order status (Pending, Accepted, In Progress, Completed, Cancelled)
- **Profile Management**: Update personal information and wallet address

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Secure API endpoints

## Tech Stack

### Backend
- **Node.js** with Express.js
- **SQLite** database
- **JWT** for authentication
- **bcryptjs** for password hashing

### Mobile App
- **React Native** with Expo
- **React Navigation** for routing
- **Axios** for API calls
- **AsyncStorage** for local data persistence
- **React Native Vector Icons** for UI icons

## Project Structure

```
USDT_CASH/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── orders.js        # Order management routes
│   │   └── users.js         # User profile routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── database.js          # Database setup and schema
│   ├── server.js            # Express server setup
│   ├── package.json
│   └── .env                 # Environment variables
│
└── mobile/
    ├── src/
    │   ├── screens/
    │   │   ├── LoginScreen.js
    │   │   ├── RegisterScreen.js
    │   │   ├── HomeScreen.js
    │   │   ├── CreateOrderScreen.js
    │   │   ├── MyOrdersScreen.js
    │   │   ├── OrderDetailsScreen.js
    │   │   └── ProfileScreen.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   └── config/
    │       └── api.js         # API configuration
    ├── App.js
    ├── package.json
    ├── app.json
    └── babel.config.js
```

## Installation & Setup

### Prerequisites

> **📋 Check requirements:** See [PREREQUISITES.md](PREREQUISITES.md) for version requirements  
> **🔧 Installation help:** See [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) for step-by-step installation

**Option 1: Docker (Recommended)**
- Docker Desktop 20.10.0+ ([Download](https://www.docker.com/products/docker-desktop))
- 4GB+ RAM available for Docker
- 20GB disk space

**Option 2: Manual Setup**
- Node.js 18.17.0+ (includes npm 9.0.0+)
- Expo CLI latest (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)
- 4GB RAM, 5GB disk space

### Quick Start with Docker

**Windows:**
```bash
# Double-click start-docker.bat
# Edit .env file with your IP address
# Access at http://localhost:3000
```

**Mac/Linux:**
```bash
chmod +x start-docker.sh
./start-docker.sh
# Edit .env file with your IP address
```

See [DOCKER_GUIDE.md](DOCKER_GUIDE.md) for detailed Docker instructions.

### Manual Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update the `.env` file with your configuration:
```env
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
```

The server will run on `http://localhost:3000`

### Mobile App Setup

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Update the API URL in `src/config/api.js`:
   - For Android Emulator: Use `10.0.2.2:3000`
   - For iOS Simulator: Use `localhost:3000`
   - For Real Device: Use your computer's IP address (e.g., `192.168.1.100:3000`)

```javascript
const API_URL = 'http://YOUR_IP_ADDRESS:3000/api';
```

4. Start the Expo development server:
```bash
npm start
```

5. Scan the QR code with Expo Go app to run on your device, or press:
   - `a` for Android emulator
   - `i` for iOS simulator
   - `w` for web browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Orders
- `GET /api/orders` - Get all orders (with optional filters)
- `GET /api/orders/my-orders` - Get current user's orders
- `GET /api/orders/:id` - Get specific order details
- `POST /api/orders` - Create new order
- `PATCH /api/orders/:id/status` - Update order status
- `POST /api/orders/:id/accept` - Accept an order
- `DELETE /api/orders/:id` - Delete an order

### Users
- `GET /api/users/me` - Get current user profile
- `PATCH /api/users/me` - Update user profile

## Database Schema

### Users Table
- `id`: Integer (Primary Key)
- `name`: Text
- `email`: Text (Unique)
- `phone`: Text
- `password`: Text (Hashed)
- `wallet_address`: Text (Optional)
- `created_at`: DateTime

### Orders Table
- `id`: Integer (Primary Key)
- `user_id`: Integer (Foreign Key)
- `order_type`: Text (BUY/SELL)
- `amount_usdt`: Real
- `amount_cash`: Real
- `rate`: Real
- `status`: Text (PENDING/ACCEPTED/IN_PROGRESS/COMPLETED/CANCELLED)
- `location`: Text (Optional)
- `notes`: Text (Optional)
- `created_at`: DateTime
- `updated_at`: DateTime

### Order Matches Table
- `id`: Integer (Primary Key)
- `order_id`: Integer (Foreign Key)
- `matched_user_id`: Integer (Foreign Key)
- `status`: Text
- `created_at`: DateTime

## How It Works

1. **Registration/Login**: Users create an account or login
2. **Create Order**: Users create a BUY or SELL order specifying:
   - Amount of USDT
   - Exchange rate
   - Preferred meeting location (optional)
   - Additional notes (optional)
3. **Browse Marketplace**: Users can browse available orders
4. **Accept Order**: Users can accept orders from other users
5. **Contact**: After accepting, users can call or email the order creator
6. **Meet in Person**: Users arrange to meet at the specified location
7. **Exchange**: Cash is exchanged for USDT
8. **Update Status**: Order status is updated to track progress
9. **Complete**: Mark order as completed after successful exchange

## Security Recommendations

⚠️ **Important Security Notes:**

1. **Always meet in public places** for safety
2. **Verify transaction details** before completing exchange
3. **Use escrow services** for large amounts (future feature)
4. **Never share sensitive information** through the app
5. **Verify wallet addresses** carefully before sending USDT
6. **Change JWT_SECRET** in production to a strong, unique value
7. **Use HTTPS** in production
8. **Implement rate limiting** for API endpoints in production
9. **Add input validation** on all user inputs
10. **Regular security audits** recommended

## Future Enhancements

- [ ] Push notifications for order updates
- [ ] Escrow service integration
- [ ] Rating and review system
- [ ] Transaction history
- [ ] Multi-currency support
- [ ] Chat functionality
- [ ] Location services integration
- [ ] ID verification
- [ ] Two-factor authentication
- [ ] Admin panel for monitoring
- [ ] Dispute resolution system

## Development Notes

### Testing on Real Devices

To test on a real device with the backend running on your computer:

1. Ensure your phone and computer are on the same WiFi network
2. Find your computer's IP address:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`
3. Update `API_URL` in `mobile/src/config/api.js` with your IP
4. Make sure your firewall allows connections on port 3000

### Common Issues

**Issue**: Cannot connect to backend from mobile app
- **Solution**: Check if backend is running, verify IP address, check firewall settings

**Issue**: Login/Register not working
- **Solution**: Check network logs, verify API endpoint URL

**Issue**: Icons not displaying
- **Solution**: Clear cache with `expo start -c`

## Contributing

This is a learning/demo project. Feel free to fork and enhance!

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Disclaimer

This application is for demonstration purposes. For production use, implement additional security measures, proper error handling, and thorough testing. Always comply with local regulations regarding cryptocurrency trading.

## Support

For issues or questions, please open an issue in the repository.

---

**Made with ❤️ for the crypto community**

