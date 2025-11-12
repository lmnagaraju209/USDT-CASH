# API Testing Guide

This guide provides examples for testing the USDT Cash Exchange API using cURL, Postman, or any HTTP client.

## Base URL

```
http://localhost:3000/api
```

## Testing Workflow

### 1. Register a New User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+1234567890",
    "password": "password123",
    "walletAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
  }'
```

**Expected Response:**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+1234567890",
    "walletAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
  }
}
```

**Save the token** - you'll need it for authenticated requests!

### 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "password123"
  }'
```

### 3. Create a BUY Order

Replace `YOUR_TOKEN` with the token from registration/login:

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "orderType": "BUY",
    "amountUsdt": 100,
    "amountCash": 105,
    "rate": 1.05,
    "location": "Downtown Starbucks, Main St",
    "notes": "Prefer afternoon meetings, 2-5 PM"
  }'
```

**Expected Response:**
```json
{
  "message": "Order created successfully",
  "orderId": 1
}
```

### 4. Create a SELL Order

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "orderType": "SELL",
    "amountUsdt": 50,
    "amountCash": 49,
    "rate": 0.98,
    "location": "Central Park, North Entrance",
    "notes": "Available weekends only"
  }'
```

### 5. Get All Orders (Marketplace)

```bash
curl -X GET http://localhost:3000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Filter by Type:**
```bash
# Get only BUY orders
curl -X GET "http://localhost:3000/api/orders?type=BUY" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get only SELL orders
curl -X GET "http://localhost:3000/api/orders?type=SELL" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get only PENDING orders
curl -X GET "http://localhost:3000/api/orders?status=PENDING" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 6. Get My Orders

```bash
curl -X GET http://localhost:3000/api/orders/my-orders \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 7. Get Specific Order Details

```bash
curl -X GET http://localhost:3000/api/orders/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 8. Accept an Order

**Note**: You need to register a second user to test this properly.

```bash
# First, register another user and get their token
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Smith",
    "email": "bob@example.com",
    "phone": "+9876543210",
    "password": "password456",
    "walletAddress": "0x8ba1f109551bD432803012645Ac136ddd64DBA72"
  }'

# Then use Bob's token to accept Alice's order
curl -X POST http://localhost:3000/api/orders/1/accept \
  -H "Authorization: Bearer BOBS_TOKEN"
```

### 9. Update Order Status

```bash
curl -X PATCH http://localhost:3000/api/orders/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "IN_PROGRESS"
  }'
```

**Valid statuses:**
- `PENDING`
- `ACCEPTED`
- `IN_PROGRESS`
- `COMPLETED`
- `CANCELLED`

### 10. Get User Profile

```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 11. Update User Profile

```bash
curl -X PATCH http://localhost:3000/api/users/me \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Alice Updated Johnson",
    "phone": "+1234567899",
    "walletAddress": "0xNEW_WALLET_ADDRESS"
  }'
```

### 12. Delete an Order

```bash
curl -X DELETE http://localhost:3000/api/orders/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Complete Test Scenario

Here's a complete workflow to test the entire system:

```bash
#!/bin/bash

BASE_URL="http://localhost:3000/api"

# 1. Register User 1 (Alice)
echo "1. Registering Alice..."
ALICE_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+1234567890",
    "password": "password123",
    "walletAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
  }')

ALICE_TOKEN=$(echo $ALICE_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Alice's token: $ALICE_TOKEN"

# 2. Alice creates a BUY order
echo -e "\n2. Alice creates BUY order..."
curl -s -X POST $BASE_URL/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ALICE_TOKEN" \
  -d '{
    "orderType": "BUY",
    "amountUsdt": 100,
    "amountCash": 105,
    "rate": 1.05,
    "location": "Downtown Starbucks",
    "notes": "Prefer afternoon"
  }'

# 3. Register User 2 (Bob)
echo -e "\n\n3. Registering Bob..."
BOB_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Smith",
    "email": "bob@example.com",
    "phone": "+9876543210",
    "password": "password456",
    "walletAddress": "0x8ba1f109551bD432803012645Ac136ddd64DBA72"
  }')

BOB_TOKEN=$(echo $BOB_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Bob's token: $BOB_TOKEN"

# 4. Bob views all orders
echo -e "\n\n4. Bob views marketplace..."
curl -s -X GET $BASE_URL/orders \
  -H "Authorization: Bearer $BOB_TOKEN"

# 5. Bob accepts Alice's order
echo -e "\n\n5. Bob accepts order #1..."
curl -s -X POST $BASE_URL/orders/1/accept \
  -H "Authorization: Bearer $BOB_TOKEN"

# 6. Alice updates order to IN_PROGRESS
echo -e "\n\n6. Alice updates order status..."
curl -s -X PATCH $BASE_URL/orders/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ALICE_TOKEN" \
  -d '{
    "status": "IN_PROGRESS"
  }'

# 7. Alice marks order as COMPLETED
echo -e "\n\n7. Alice completes the order..."
curl -s -X PATCH $BASE_URL/orders/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ALICE_TOKEN" \
  -d '{
    "status": "COMPLETED"
  }'

# 8. View final order status
echo -e "\n\n8. Final order details..."
curl -s -X GET $BASE_URL/orders/1 \
  -H "Authorization: Bearer $ALICE_TOKEN"

echo -e "\n\nTest complete!"
```

## Postman Collection

You can import this JSON into Postman:

```json
{
  "info": {
    "name": "USDT Cash Exchange API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000/api"
    },
    {
      "key": "token",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john@example.com\",\n  \"phone\": \"+1234567890\",\n  \"password\": \"password123\",\n  \"walletAddress\": \"0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb\"\n}",
              "options": {
                "raw": {
                  "language": "json"
                }
              }
            },
            "url": {
              "raw": "{{baseUrl}}/auth/register",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "register"]
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"john@example.com\",\n  \"password\": \"password123\"\n}",
              "options": {
                "raw": {
                  "language": "json"
                }
              }
            },
            "url": {
              "raw": "{{baseUrl}}/auth/login",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "login"]
            }
          }
        }
      ]
    },
    {
      "name": "Orders",
      "item": [
        {
          "name": "Create Order",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"orderType\": \"BUY\",\n  \"amountUsdt\": 100,\n  \"amountCash\": 105,\n  \"rate\": 1.05,\n  \"location\": \"Downtown Starbucks\",\n  \"notes\": \"Prefer afternoon meetings\"\n}",
              "options": {
                "raw": {
                  "language": "json"
                }
              }
            },
            "url": {
              "raw": "{{baseUrl}}/orders",
              "host": ["{{baseUrl}}"],
              "path": ["orders"]
            }
          }
        },
        {
          "name": "Get All Orders",
          "request": {
            "method": "GET",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              }
            ],
            "url": {
              "raw": "{{baseUrl}}/orders",
              "host": ["{{baseUrl}}"],
              "path": ["orders"]
            }
          }
        },
        {
          "name": "Get My Orders",
          "request": {
            "method": "GET",
            "header": [
              {
                "key": "Authorization",
                "value": "Bearer {{token}}"
              }
            ],
            "url": {
              "raw": "{{baseUrl}}/orders/my-orders",
              "host": ["{{baseUrl}}"],
              "path": ["orders", "my-orders"]
            }
          }
        }
      ]
    }
  ]
}
```

## Error Testing

### Test Invalid Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "wrong@example.com",
    "password": "wrongpassword"
  }'
```

**Expected:** `401 Unauthorized`

### Test Unauthorized Access
```bash
curl -X GET http://localhost:3000/api/orders/my-orders
```

**Expected:** `401 Unauthorized` (no token provided)

### Test Invalid Token
```bash
curl -X GET http://localhost:3000/api/orders/my-orders \
  -H "Authorization: Bearer INVALID_TOKEN"
```

**Expected:** `401 Unauthorized`

### Test Missing Fields
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "orderType": "BUY"
  }'
```

**Expected:** `400 Bad Request` (missing required fields)

## Tips

1. **Save tokens**: Use environment variables or save them to a file
2. **Use jq**: Parse JSON responses with `jq` for better readability
   ```bash
   curl ... | jq '.'
   ```
3. **Script it**: Create test scripts for repetitive tasks
4. **Postman**: Import the collection for easier testing
5. **Monitor logs**: Watch the backend console for errors

## Health Check

```bash
curl http://localhost:3000/
```

**Expected Response:**
```json
{
  "message": "USDT-Cash Exchange API is running"
}
```

This confirms the server is up and running!

