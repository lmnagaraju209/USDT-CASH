# USDT Cash Exchange - Mobile App

React Native mobile application built with Expo for P2P USDT-Cash exchange.

## Quick Start

```bash
npm install
npm start
```

Then:
- Scan QR code with Expo Go app
- Press `a` for Android emulator
- Press `i` for iOS simulator

## Configuration

**IMPORTANT**: Before running, update the API URL in `src/config/api.js`

```javascript
// For Android Emulator
const API_URL = 'http://10.0.2.2:3000/api';

// For iOS Simulator
const API_URL = 'http://localhost:3000/api';

// For Real Device (use your computer's IP)
const API_URL = 'http://192.168.1.XXX:3000/api';
```

## Features

### User Authentication
- Register new account
- Login with email/password
- Secure JWT token storage
- Auto-login on app restart

### Marketplace (Home)
- Browse all available orders
- Filter by BUY/SELL type
- Pull to refresh
- View order details
- Accept orders from other users

### Create Order
- Toggle between BUY/SELL
- Set USDT amount
- Set exchange rate
- Automatic cash calculation
- Add meeting location
- Add custom notes

### My Orders
- View all your orders
- Update order status
- Delete orders
- See order timeline
- Track order progress

### Order Details
- Complete order information
- Contact seller/buyer via call or email
- View wallet addresses
- Order timeline
- Safety reminders

### Profile
- View user information
- Edit name, phone, wallet
- Update profile
- Logout

## Project Structure

```
mobile/
├── src/
│   ├── screens/          # All app screens
│   ├── context/          # React context (Auth)
│   └── config/           # API configuration
├── App.js               # Main app component
├── app.json             # Expo configuration
├── package.json
└── babel.config.js
```

## Screens

1. **LoginScreen** - User authentication
2. **RegisterScreen** - New user registration
3. **HomeScreen** - Marketplace with order listings
4. **CreateOrderScreen** - Create new buy/sell orders
5. **MyOrdersScreen** - User's order management
6. **OrderDetailsScreen** - Detailed order view
7. **ProfileScreen** - User profile management

## Navigation

The app uses React Navigation with:
- Stack Navigator for auth flow
- Bottom Tab Navigator for main app
- Icons from Ionicons

## State Management

- React Context API for authentication
- AsyncStorage for token persistence
- Local state in components

## Styling

- StyleSheet API for component styling
- Consistent color scheme (Indigo primary)
- Responsive layouts
- Modern UI/UX design

## Development

### Clear Cache
```bash
expo start -c
```

### Run on Specific Platform
```bash
npm run android   # Android
npm run ios       # iOS
npm run web       # Web browser
```

### Troubleshooting

**Can't connect to backend:**
1. Verify backend is running
2. Check API_URL configuration
3. Ensure same WiFi network (for real devices)
4. Check firewall settings

**Icons not showing:**
```bash
expo start -c
```

**Metro bundler issues:**
```bash
rm -rf node_modules
npm install
expo start -c
```

## Building for Production

### Build APK (Android)
```bash
expo build:android
```

### Build IPA (iOS)
```bash
expo build:ios
```

### Publish Update
```bash
expo publish
```

## Environment-Specific Configuration

For different environments (dev, staging, prod), update the API_URL:

```javascript
const ENV = {
  dev: 'http://localhost:3000/api',
  staging: 'https://staging-api.example.com/api',
  prod: 'https://api.example.com/api'
};

const API_URL = ENV.dev; // Change based on environment
```

## Security Notes

- Tokens stored in AsyncStorage
- HTTPS recommended for production
- Input validation on all forms
- Secure password handling
- JWT token expiration (7 days)

## Dependencies

Main dependencies:
- `expo` - Development platform
- `react-navigation` - Navigation
- `axios` - HTTP client
- `react-native-vector-icons` - Icon library
- `@react-native-async-storage/async-storage` - Local storage

## Performance

- Optimized FlatList rendering
- Pull-to-refresh for data updates
- Lazy loading where applicable
- Efficient re-renders with React hooks

## Accessibility

- Descriptive labels
- Touch target sizes
- Color contrast ratios
- Screen reader support

## Future Enhancements

- Push notifications
- Real-time chat
- Location services
- Image upload
- Biometric authentication
- Dark mode
- Multiple languages

