# 🚀 Quick Start Guide

Get the Shipping Charge Estimator API running in 5 minutes!

---

## Prerequisites

- Node.js (v16+)
- npm or yarn

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Create Environment File

```bash
cp .env.example .env
```

The default `.env` contains:
```env
PORT=3000
NODE_ENV=development
CACHE_TTL=300
```

---

## 3. Start the Server

### Development Mode (with hot reload):
```bash
npm run dev
```

### Production Build:
```bash
npm run build
npm start
```

Server will start at: **http://localhost:3000**

---

## 4. Test the APIs

### Option A: Use the Test Script
```bash
node test-apis.js
```

### Option B: Manual Testing

#### Health Check
```bash
curl http://localhost:3000/health
```

#### Get Nearest Warehouse
```bash
curl "http://localhost:3000/api/v1/warehouse/nearest?sellerId=seller-001&productId=prod-001"
```

#### Calculate Shipping Charge
```bash
curl "http://localhost:3000/api/v1/shipping-charge?warehouseId=wh-001&customerId=cust-002&deliverySpeed=express"
```

#### Combined Calculation (POST)
Using PowerShell:
```powershell
Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/shipping-charge/calculate' `
  -Method Post `
  -Body (@{
    sellerId = 'seller-001'
    customerId = 'cust-001'
    deliverySpeed = 'express'
    productId = 'prod-001'
  } | ConvertTo-Json) `
  -ContentType 'application/json'
```

---

## 5. Run Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm run test:watch
```

---

## 🎯 Sample IDs for Testing

### Sellers
- `seller-001` - Amit Electronics (Delhi)
- `seller-002` - Fashion Hub (Mumbai)

### Customers
- `cust-001` - Kumar Kirana Store (Delhi)
- `cust-002` - Sharma Retail Hub (Mumbai)
- `cust-003` - Patel Trading Co (Bangalore)

### Products
- `prod-001` - Samsung LED TV (8.5 kg)
- `prod-002` - Sony Headphones (0.5 kg)
- `prod-003` - Cotton T-Shirt Pack (1.2 kg)
- `prod-004` - Laptop Dell Inspiron (2.3 kg)

### Warehouses
- `wh-001` - Delhi North Warehouse
- `wh-002` - Mumbai Central Warehouse
- `wh-003` - Bangalore Tech Park Warehouse
- `wh-004` - Chennai Port Warehouse
- `wh-005` - Kolkata East Warehouse

---

## 📖 API Endpoints

### 1. Health Check
```
GET /health
```

### 2. Get Nearest Warehouse
```
GET /api/v1/warehouse/nearest?sellerId=<id>&productId=<id>
```

### 3. Get Shipping Charge
```
GET /api/v1/shipping-charge?warehouseId=<id>&customerId=<id>&deliverySpeed=<standard|express>
```

### 4. Calculate Combined Shipping
```
POST /api/v1/shipping-charge/calculate
Body: {
  "sellerId": "seller-001",
  "customerId": "cust-001",
  "deliverySpeed": "express",
  "productId": "prod-001"  // optional
}
```

---

## 📊 Expected Results

### Shipping Calculation Example:
- **Distance:** 1153.24 km (Delhi to Mumbai)
- **Weight:** 8.5 kg (Samsung TV)
- **Transport Mode:** Aeroplane (>500 km)
- **Delivery Speed:** Express
- **Calculation:**
  - Base: 1153.24 km × 8.5 kg × ₹1/km/kg = ₹9802.54
  - Speed Base: ₹10
  - Speed Extra: 8.5 kg × ₹1.2/kg = ₹10.2
  - **Total: ₹9822.74**

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in .env file
PORT=3001
```

### Tests Failing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm test
```

### TypeScript Errors
```bash
# Rebuild
npm run build
```

---

## 📚 Additional Resources

- **Full Documentation:** See `README.md`
- **Test Results:** See `API_TEST_RESULTS.md`
- **Project Summary:** See `PROJECT_SUMMARY.md`

---

## ✅ Verification Checklist

- [ ] Server starts without errors
- [ ] Health endpoint returns 200
- [ ] All test endpoints work
- [ ] Test suite passes (54/54)
- [ ] Caching is working
- [ ] Error handling works properly

---

## 🎉 You're Ready!

The API is now running and ready to accept requests. All sample data is pre-loaded, so you can start testing immediately.

**Happy Testing! 🚀**
