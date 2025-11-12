# USDT Cash Exchange - Backend API

RESTful API server for the USDT Cash Exchange platform.

## Quick Start

```bash
npm install
npm start
```

Server will run on `http://localhost:3000`

## Environment Variables

Create a `.env` file:

```env
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "password": "password123",
  "walletAddress": "0x..." (optional)
}

Response: {
  "token": "jwt-token",
  "user": { ... }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: {
  "token": "jwt-token",
  "user": { ... }
}
```

### Order Endpoints (Requires Authentication)

All order endpoints require `Authorization: Bearer <token>` header.

#### Get All Orders
```
GET /api/orders?type=BUY&status=PENDING
Authorization: Bearer <token>

Query Parameters:
- type: BUY or SELL (optional)
- status: PENDING, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED (optional)

Response: {
  "orders": [...]
}
```

#### Get My Orders
```
GET /api/orders/my-orders
Authorization: Bearer <token>

Response: {
  "orders": [...]
}
```

#### Get Order Details
```
GET /api/orders/:id
Authorization: Bearer <token>

Response: {
  "order": { ... }
}
```

#### Create Order
```
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderType": "BUY",
  "amountUsdt": 100,
  "amountCash": 100,
  "rate": 1.0,
  "location": "Downtown Coffee Shop",
  "notes": "Prefer morning meetings"
}

Response: {
  "message": "Order created successfully",
  "orderId": 1
}
```

#### Update Order Status
```
PATCH /api/orders/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "COMPLETED"
}

Response: {
  "message": "Order status updated successfully"
}
```

#### Accept Order
```
POST /api/orders/:id/accept
Authorization: Bearer <token>

Response: {
  "message": "Order accepted successfully",
  "matchId": 1
}
```

#### Delete Order
```
DELETE /api/orders/:id
Authorization: Bearer <token>

Response: {
  "message": "Order deleted successfully"
}
```

### User Endpoints (Requires Authentication)

#### Get Profile
```
GET /api/users/me
Authorization: Bearer <token>

Response: {
  "user": { ... }
}
```

#### Update Profile
```
PATCH /api/users/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "+1234567890",
  "walletAddress": "0x..."
}

Response: {
  "message": "Profile updated successfully"
}
```

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (not allowed to access resource)
- `404` - Not Found
- `500` - Internal Server Error

## Database Schema

See the main README.md for database schema details.

## Development

Start with auto-reload:
```bash
npm run dev
```

## Production Notes

- Change `JWT_SECRET` to a strong random value
- Use a production database (PostgreSQL/MySQL)
- Enable HTTPS
- Add rate limiting
- Set up proper logging
- Add monitoring and alerts

