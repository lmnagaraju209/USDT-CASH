# Changelog

All notable changes to the USDT Cash Exchange project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-12

### Added

#### Backend
- RESTful API server with Express.js
- SQLite database with complete schema
- JWT-based authentication system
- User registration and login endpoints
- Order management system (create, read, update, delete)
- Order acceptance and matching functionality
- User profile management
- Secure password hashing with bcrypt
- CORS support for mobile app
- Environment variable configuration

#### Mobile App
- React Native app with Expo framework
- User authentication (Register/Login)
- Secure token storage with AsyncStorage
- Bottom tab navigation
- Home screen (Marketplace) with order listings
- Order filtering (All, Buy, Sell)
- Create Order screen with BUY/SELL toggle
- Automatic cash calculation
- My Orders screen with status management
- Order Details screen with contact information
- Profile screen with edit functionality
- Pull-to-refresh functionality
- Modern, responsive UI design
- Call and email integration
- Real-time order status updates

#### Documentation
- Comprehensive README with setup instructions
- Quick setup guide (SETUP_GUIDE.md)
- System architecture documentation (ARCHITECTURE.md)
- API testing guide with cURL examples
- Backend-specific README
- Mobile app-specific README
- Contributing guidelines
- License file (MIT)
- Changelog

#### Scripts
- Quick start scripts for Windows (.bat)
- Quick start scripts for Unix/Mac (.sh)
- Separate scripts for backend and mobile

### Features

#### User Management
- User registration with email verification
- Secure login with JWT tokens
- Profile viewing and editing
- Wallet address management
- Session persistence

#### Order Management
- Create buy/sell orders for USDT
- Set custom exchange rates
- Add meeting location preferences
- Include custom notes
- View all marketplace orders
- Filter orders by type and status
- Accept orders from other users
- Update order status (Pending → Accepted → In Progress → Completed)
- Delete own orders
- View detailed order information

#### Security
- Password hashing (bcrypt)
- JWT token authentication
- Protected API routes
- Input validation
- SQL injection prevention
- CORS configuration

#### User Experience
- Clean, modern interface
- Intuitive navigation
- Real-time updates
- Loading states
- Error handling
- User feedback messages
- Contact integration (call/email)
- Order timeline tracking

### Technical Details

#### Backend Tech Stack
- Node.js
- Express.js 4.x
- SQLite3
- JSON Web Tokens (JWT)
- bcryptjs
- CORS middleware
- dotenv for environment variables

#### Mobile Tech Stack
- React Native 0.72.6
- Expo ~49.0.0
- React Navigation 6.x
- Axios for HTTP requests
- AsyncStorage for local storage
- React Native Vector Icons

#### Database Schema
- Users table with authentication fields
- Orders table with transaction details
- Order_matches table for tracking acceptances
- Proper foreign key relationships
- Indexed fields for performance

### Known Limitations
- SQLite database (suitable for development/small scale)
- No real-time notifications
- No chat functionality
- No escrow service
- No user verification (KYC)
- Manual order status updates
- No dispute resolution system

### Future Roadmap
- Push notifications
- Real-time chat
- Escrow integration
- User ratings and reviews
- KYC/verification
- Advanced search and filters
- Transaction history
- Multi-currency support
- Admin dashboard
- Two-factor authentication

---

## Version History

### [1.0.0] - 2025-11-12
- Initial release with core P2P exchange functionality

---

## How to Update

When updating from one version to another, follow these steps:

1. **Backup your database**
   ```bash
   cp backend/usdt_cash.db backend/usdt_cash.db.backup
   ```

2. **Pull latest changes**
   ```bash
   git pull origin main
   ```

3. **Update dependencies**
   ```bash
   cd backend && npm install
   cd ../mobile && npm install
   ```

4. **Run migrations** (when available in future versions)

5. **Restart services**
   ```bash
   # Backend
   cd backend && npm start
   
   # Mobile
   cd mobile && npm start
   ```

## Support

For issues or questions about specific versions, please check the documentation or open an issue on GitHub.

