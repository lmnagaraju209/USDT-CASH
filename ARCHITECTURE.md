# USDT Cash Exchange - System Architecture

## Overview

This document describes the architecture of the USDT Cash Exchange platform, a peer-to-peer marketplace for exchanging USDT cryptocurrency with cash through in-person meetings.

## System Components

### 1. Mobile Application (React Native + Expo)

**Purpose**: User interface for iOS and Android devices

**Technology Stack**:
- React Native 0.72.6
- Expo ~49.0.0
- React Navigation 6.x
- Axios for HTTP requests
- AsyncStorage for local data

**Key Features**:
- Cross-platform (iOS & Android)
- Offline-capable authentication
- Real-time order updates via pull-to-refresh
- Responsive UI with modern design

**Screens**:
- Authentication Flow: Login, Register
- Main App: Home (Marketplace), Create Order, My Orders, Profile
- Detail Views: Order Details

### 2. Backend API (Node.js + Express)

**Purpose**: RESTful API server handling business logic and data persistence

**Technology Stack**:
- Node.js
- Express.js 4.x
- SQLite3 for database
- JWT for authentication
- bcryptjs for password hashing

**Architecture Pattern**: MVC (Model-View-Controller)
- Routes: Handle HTTP requests
- Middleware: Authentication, error handling
- Database: Data persistence layer

**API Structure**:
```
/api
  /auth
    POST /register
    POST /login
  /orders
    GET /
    GET /my-orders
    GET /:id
    POST /
    PATCH /:id/status
    POST /:id/accept
    DELETE /:id
  /users
    GET /me
    PATCH /me
```

### 3. Database (SQLite)

**Purpose**: Persistent data storage

**Schema**:

```sql
Users
├── id (PK)
├── name
├── email (unique)
├── phone
├── password (hashed)
├── wallet_address
└── created_at

Orders
├── id (PK)
├── user_id (FK → Users)
├── order_type (BUY/SELL)
├── amount_usdt
├── amount_cash
├── rate
├── status
├── location
├── notes
├── created_at
└── updated_at

Order_Matches
├── id (PK)
├── order_id (FK → Orders)
├── matched_user_id (FK → Users)
├── status
└── created_at
```

## Data Flow

### 1. User Registration Flow
```
Mobile App → POST /api/auth/register
           ↓
     Backend validates input
           ↓
     Hash password (bcrypt)
           ↓
     Insert into Users table
           ↓
     Generate JWT token
           ↓
     Return token + user data
           ↓
     Mobile App stores token
           ↓
     Navigate to main app
```

### 2. Order Creation Flow
```
Mobile App → POST /api/orders (with JWT)
           ↓
     Backend verifies JWT
           ↓
     Validate order data
           ↓
     Insert into Orders table
           ↓
     Return success + order ID
           ↓
     Mobile App shows confirmation
           ↓
     Navigate to My Orders
```

### 3. Order Acceptance Flow
```
User A: Creates order (BUY 100 USDT)
           ↓
Order visible in marketplace
           ↓
User B: Views order details
           ↓
User B: Clicks "Accept"
           ↓
POST /api/orders/:id/accept
           ↓
Backend creates Order_Match
           ↓
Order status → ACCEPTED
           ↓
User B sees contact info
           ↓
Users arrange meeting
           ↓
Complete exchange in person
           ↓
Update order status → COMPLETED
```

## Security Architecture

### 1. Authentication
- **JWT (JSON Web Tokens)**: Stateless authentication
- **Token Storage**: AsyncStorage on mobile
- **Token Expiry**: 7 days
- **Password Hashing**: bcrypt with salt rounds

### 2. Authorization
- **Protected Routes**: All order/user routes require authentication
- **Owner Validation**: Users can only modify their own orders
- **Middleware**: JWT verification on every protected request

### 3. Data Protection
- **Password**: Never stored in plain text
- **SQL Injection**: Parameterized queries
- **XSS Prevention**: Input sanitization
- **CORS**: Enabled for mobile app access

### 4. Transport Security
- **Development**: HTTP
- **Production**: HTTPS (TLS/SSL) recommended

## Scalability Considerations

### Current Architecture (v1.0)
- Single server deployment
- SQLite database (file-based)
- Synchronous request handling
- Suitable for: 100-1000 users

### Future Scalability Improvements

#### Phase 1: Enhanced Single Server
- Migrate to PostgreSQL/MySQL
- Add Redis for caching
- Implement connection pooling
- Add rate limiting

#### Phase 2: Horizontal Scaling
- Load balancer (NGINX)
- Multiple API server instances
- Shared database cluster
- Session store (Redis)

#### Phase 3: Microservices
```
API Gateway
    ↓
├── Auth Service
├── Order Service
├── User Service
├── Notification Service
└── Payment Service
```

## Performance Optimization

### Mobile App
1. **List Rendering**: FlatList with optimized rendering
2. **State Management**: Local state + Context API
3. **Network Calls**: Axios with request/response interceptors
4. **Caching**: Token cached locally
5. **Image Optimization**: Compressed assets

### Backend
1. **Database Indexing**: Indexed on email, user_id, status
2. **Query Optimization**: Efficient SQL queries with JOINs
3. **Connection Handling**: Keep-alive connections
4. **Response Time**: < 200ms for most endpoints

### Database
1. **Indexes**: Primary keys, foreign keys, unique constraints
2. **Query Planning**: Optimized JOIN operations
3. **Future**: Move to PostgreSQL for better performance

## Deployment Architecture

### Development
```
Developer Machine
├── Backend (localhost:3000)
└── Mobile App (Expo Dev Server)
    └── Connected Device/Emulator
```

### Production (Recommended)

```
Mobile Devices (iOS/Android)
        ↓
    CDN (Static Assets)
        ↓
Load Balancer (HTTPS)
        ↓
    API Servers (x3)
        ↓
Database Cluster (Primary + Replicas)
        ↓
    Backup Storage
```

### Hosting Options

**Backend**:
- AWS EC2 / Elastic Beanstalk
- DigitalOcean Droplets
- Heroku (easiest for MVP)
- Google Cloud Platform

**Database**:
- AWS RDS (PostgreSQL)
- DigitalOcean Managed Databases
- Heroku Postgres

**Mobile App**:
- Expo EAS Build
- App Store (iOS)
- Google Play Store (Android)

## Monitoring & Logging

### Current Implementation
- Console logging
- Express error handler

### Recommended for Production
- **Application Monitoring**: New Relic, Datadog
- **Error Tracking**: Sentry
- **Logs**: Winston + CloudWatch
- **Analytics**: Google Analytics, Mixpanel
- **Uptime Monitoring**: Pingdom, UptimeRobot

## Backup & Recovery

### Database Backups
- **Frequency**: Daily automated backups
- **Retention**: 30 days
- **Storage**: S3 or equivalent
- **Testing**: Monthly restore tests

### Disaster Recovery
- **RTO** (Recovery Time Objective): 4 hours
- **RPO** (Recovery Point Objective): 24 hours
- **Backup Strategy**: Full daily + incremental hourly

## Integration Points

### Current
- Mobile App ↔ Backend API (REST)

### Future Integrations
1. **Payment Gateways**: Stripe, PayPal
2. **Wallet APIs**: Web3.js for blockchain
3. **SMS/Email**: Twilio, SendGrid
4. **Push Notifications**: Firebase Cloud Messaging
5. **KYC Services**: Jumio, Onfido
6. **Location Services**: Google Maps API

## API Versioning Strategy

### Current: v1 (implicit)
- Base URL: `/api/...`

### Future: Explicit Versioning
```
/api/v1/orders
/api/v2/orders  (when breaking changes needed)
```

**Versioning Approach**:
- URL-based versioning
- Maintain backward compatibility
- Deprecation notices (6 months)

## Technology Choices Rationale

### React Native + Expo
**Why**: 
- Cross-platform (iOS + Android)
- Fast development
- Large community
- Easy updates via OTA

### Node.js + Express
**Why**:
- JavaScript full-stack
- Fast development
- Large ecosystem
- Easy scaling

### SQLite → PostgreSQL (future)
**Why**:
- SQLite: Easy setup, zero config
- PostgreSQL: Production-ready, ACID compliance

### JWT Authentication
**Why**:
- Stateless
- Scalable
- Standard industry practice

## Security Threat Model

### Threats
1. **Unauthorized Access**: JWT expiry + validation
2. **Data Breach**: Password hashing + HTTPS
3. **SQL Injection**: Parameterized queries
4. **XSS Attacks**: Input sanitization
5. **Man-in-the-Middle**: HTTPS required in production
6. **Brute Force**: Rate limiting (future)
7. **Fraud**: User verification (future)

### Mitigations
- Regular security audits
- Dependency updates
- Penetration testing
- Bug bounty program (future)

## Compliance & Regulations

**Note**: This varies by jurisdiction

### Considerations
- **KYC** (Know Your Customer): User verification
- **AML** (Anti-Money Laundering): Transaction monitoring
- **Data Privacy**: GDPR, CCPA compliance
- **Crypto Regulations**: Local crypto trading laws

**Recommendation**: Consult legal counsel before production deployment

## Future Architecture Evolution

### Phase 1: Current (v1.0)
- Monolithic architecture
- Single database
- Manual processes

### Phase 2: Enhanced (v2.0)
- Microservices architecture
- Event-driven design
- Automated KYC/verification
- Real-time notifications
- Escrow service

### Phase 3: Scale (v3.0)
- Global deployment
- Multi-region databases
- Machine learning (fraud detection)
- Advanced analytics
- White-label solution

## Development Workflow

```
Developer
    ↓
Git (Feature Branch)
    ↓
Pull Request
    ↓
Code Review
    ↓
CI/CD Pipeline (GitHub Actions)
    ├── Run Tests
    ├── Build
    └── Deploy to Staging
    ↓
QA Testing
    ↓
Deploy to Production
    ↓
Monitor & Log
```

## Conclusion

This architecture provides a solid foundation for a P2P USDT-Cash exchange platform. It's designed to:
- Scale from MVP to production
- Maintain security best practices
- Enable future enhancements
- Support multiple platforms

For production deployment, consider implementing the recommended enhancements in phases based on user growth and business needs.

