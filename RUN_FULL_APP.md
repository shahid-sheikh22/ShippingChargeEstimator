# 🚀 How to Run the Full Application (Backend + Frontend)

## Quick Start - 3 Simple Steps

### Step 1: Build the Project
```bash
npm run build
```

### Step 2: Start the Server
```bash
npm run dev
```

### Step 3: Open in Browser
```
http://localhost:3000
```

**That's it!** You'll see the complete Shipping Charge Estimator with:
- ✅ Beautiful web interface
- ✅ Find nearest warehouse
- ✅ Calculate shipping charges
- ✅ End-to-end calculator
- ✅ Real-time API integration
- ✅ Responsive design

---

## What You'll See

### 1. **Header**
- "Shipping Charge Estimator - E-Commerce Logistics Management System"
- Purple-blue gradient design

### 2. **Status Bar**
- API connection status (green = connected, red = disconnected)
- Backend URL displayed
- Auto-refreshes every 30 seconds

### 3. **Three Calculator Cards**

#### Card 1: Find Nearest Warehouse
- Select seller and product
- Click "Find Nearest Warehouse"
- See warehouse details, location, coordinates, contact

#### Card 2: Calculate Shipping Charge
- Select warehouse, customer, delivery speed
- Click "Calculate Shipping"
- See detailed breakdown: distance, weight, transport mode, total charge

#### Card 3: End-to-End Calculator
- Select seller, customer, product, delivery speed
- Click "Calculate Full Estimate"
- See complete flow: warehouse selection + full shipping calculation

---

## Sample Test Scenario

### Quick Test:
1. **Find Warehouse:**
   - Seller: Amit Electronics (Delhi)
   - Product: Samsung LED TV 43" (8.5 kg)
   - Click "Find Nearest Warehouse"
   - Result: Delhi North Warehouse

2. **Calculate Shipping:**
   - Warehouse: Delhi North Warehouse
   - Customer: Kumar Kirana Store (Delhi)
   - Speed: Standard
   - Click "Calculate Shipping"
   - Result: ~₹53.32 (14.44 km, Mini Van)

3. **Full Estimate:**
   - Seller: Amit Electronics
   - Customer: Sharma Retail Hub (Mumbai)
   - Product: Samsung LED TV
   - Speed: Express
   - Click "Calculate Full Estimate"
   - Result: ~₹9,822.74 (1153 km, Aeroplane)

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Windows - Find and kill process
netstat -ano | findstr :3000
taskkill /F /PID <process_id>

# Then restart
npm run dev
```

### Frontend Not Loading
1. Make sure you built the project: `npm run build`
2. Restart the server: `npm run dev`
3. Clear browser cache
4. Try: http://localhost:3000 (not file://)

### API Status Shows "Disconnected"
1. Verify server is running (check terminal for "Server is running" message)
2. Test API directly: http://localhost:3000/health
3. Should return: `{"success":true,"message":"Shipping Charge Estimator API is running"}`

### CORS Errors
- Don't open `public/index.html` directly
- Always use: http://localhost:3000
- Backend serves the frontend automatically

---

## File Locations

- **Frontend:** `public/index.html` (single file - HTML + CSS + JavaScript)
- **Backend:** `src/` folder (TypeScript)
- **API:** Runs on port 3000
- **Documentation:** See `FRONTEND_GUIDE.md` for detailed frontend docs

---

## Development Mode

The server runs with **hot-reload** in development:
- Changes to backend code → Server auto-restarts
- Changes to `public/index.html` → Refresh browser
- No need to rebuild for HTML/CSS/JS changes in public folder

---

## Production Build

For production deployment:
```bash
npm run build
npm start
```

Then open: http://localhost:3000 (or your deployment URL)

---

## Summary

✅ **Full-stack application** - Backend + Frontend in one project
✅ **Single command** - `npm run dev` starts everything
✅ **Single URL** - http://localhost:3000 for everything
✅ **No separate frontend build** - Simple HTML/CSS/JS
✅ **Production-ready** - Beautiful, responsive, functional

**Enjoy your complete Shipping Charge Estimator!** 🎉
