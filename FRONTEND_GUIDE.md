# Frontend User Guide

## Shipping Charge Estimator - Complete Web Interface

---

## Overview

The project now includes a **beautiful, modern frontend** with a responsive web interface for all shipping calculation features.

---

## Access the Frontend

### Option 1: Direct File Access (Quick Start)
1. **Open the HTML file directly in your browser:**
   - Navigate to: `public/index.html`
   - Double-click to open in your default browser
   - OR right-click → "Open with" → Choose your browser (Chrome, Edge, Firefox)

**Note:** When opening directly, you may see CORS errors. Use Option 2 for full functionality.

### Option 2: Through Backend Server (Recommended)
1. **Start the backend server:**
   ```bash
   npm run dev
   ```

2. **Open your browser and go to:**
   ```
   http://localhost:3000
   ```

3. **That's it!** The frontend will load automatically and connect to the API.

---

## Frontend Features

### 1. **API Status Indicator**
- Real-time connection status (Connected/Disconnected)
- Green dot when API is available
- Red dot when API is down
- Auto-checks every 30 seconds

### 2. **Find Nearest Warehouse**
**Purpose:** Find the closest warehouse to a seller for a specific product

**How to use:**
1. Select a **Seller** (e.g., Amit Electronics - Delhi)
2. Select a **Product** (e.g., Samsung LED TV)
3. Click **"Find Nearest Warehouse"**
4. View results:
   - Warehouse name and code
   - Location (city, state)
   - Coordinates
   - Contact person
   - Cache status badge (if from cache)

### 3. **Calculate Shipping Charge**
**Purpose:** Calculate shipping cost between warehouse and customer

**How to use:**
1. Select a **Warehouse** (e.g., Delhi North Warehouse)
2. Select a **Customer** (e.g., Kumar Kirana Store)
3. Select **Delivery Speed** (Standard or Express)
4. Click **"Calculate Shipping"**
5. View detailed breakdown:
   - Distance (km)
   - Weight (kg)
   - Transport mode (Mini Van/Truck/Aeroplane)
   - Base shipping cost
   - Speed charge
   - **Total shipping charge in ₹**

### 4. **End-to-End Calculator**
**Purpose:** Complete calculation from seller to customer with automatic warehouse selection

**How to use:**
1. Select **Seller**
2. Select **Customer**
3. Select **Product** (optional - uses default weight if not selected)
4. Select **Delivery Speed** (Standard or Express)
5. Click **"Calculate Full Estimate"**
6. View comprehensive results:
   - Auto-selected warehouse
   - Full shipping details
   - Distance, weight, transport mode
   - **Final shipping charge in ₹**

---

## Sample Data Available

### Sellers
- **seller-001** - Amit Electronics (Delhi)
- **seller-002** - Fashion Hub (Mumbai)

### Customers
- **cust-001** - Kumar Kirana Store (Delhi)
- **cust-002** - Sharma Retail Hub (Mumbai)
- **cust-003** - Patel Trading Co (Bangalore)

### Products
- **prod-001** - Samsung LED TV 43" (8.5 kg)
- **prod-002** - Sony Headphones (0.5 kg)
- **prod-003** - Cotton T-Shirt Pack (1.2 kg)
- **prod-004** - Laptop Dell Inspiron (2.3 kg)

### Warehouses
- **wh-001** - Delhi North Warehouse
- **wh-002** - Mumbai Central Warehouse
- **wh-003** - Bangalore Tech Park Warehouse
- **wh-004** - Chennai Port Warehouse
- **wh-005** - Kolkata East Warehouse

---

## Design Features

### Modern UI/UX
- **Gradient Design** - Purple-blue gradient theme
- **Card Layout** - Clean, organized card-based interface
- **Responsive** - Works on desktop, tablet, and mobile
- **Loading States** - Spinner and loading messages
- **Error Handling** - Clear error messages
- **Success Feedback** - Visual confirmation of results

### User Experience
- **Dropdown Menus** - Easy selection with pre-loaded data
- **Real-time Updates** - Instant API responses
- **Cache Indicators** - Shows when data is from cache
- **Clear Layout** - Organized sections for each feature
- **Professional Look** - Production-ready design

### Responsive Design
- **Desktop** - 3-column grid layout
- **Tablet** - 2-column layout
- **Mobile** - Single column, stacked layout
- **Flexible** - Adapts to screen size

---

## Technical Details

### Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients, flexbox, grid
- **Vanilla JavaScript** - No frameworks, pure JS
- **Fetch API** - Async API calls
- **Responsive Design** - Mobile-first approach

### API Integration
- **Base URL:** `http://localhost:3000`
- **Endpoints Used:**
  - GET `/health` - API health check
  - GET `/api/v1/warehouse/nearest` - Find warehouse
  - GET `/api/v1/shipping-charge` - Calculate shipping
  - POST `/api/v1/shipping-charge/calculate` - Combined calculation

### Browser Support
- Chrome (recommended)
- Firefox
- Edge
- Safari
- Opera

---

## Troubleshooting

### Issue: "API Status: Disconnected"
**Solution:**
1. Make sure backend server is running: `npm run dev`
2. Check if port 3000 is available
3. Verify server started successfully (look for "Server is running" message)

### Issue: CORS Errors
**Solution:**
1. Access frontend through `http://localhost:3000` (not file://)
2. Backend has CORS enabled for all origins
3. Don't open index.html directly - use the server

### Issue: "Error: Failed to fetch"
**Solution:**
1. Backend server must be running
2. Check browser console for details
3. Verify API_BASE_URL is `http://localhost:3000` in the HTML file

### Issue: Page not loading
**Solution:**
1. Rebuild the project: `npm run build`
2. Restart the server: `npm run dev`
3. Clear browser cache
4. Try incognito/private mode

---

## File Structure

```
project-root/
├── public/
│   └── index.html          # Frontend application
├── src/
│   ├── app.ts              # Updated to serve static files
│   └── ...
└── dist/                   # After build
    ├── public/             # Served static files
    │   └── index.html
    └── ...
```

---

## Next Steps to Run

1. **Rebuild the project** (if you made changes):
   ```bash
   npm run build
   ```

2. **Start the server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

4. **Start calculating!** Use any of the three calculators.

---

## Customization

### Change API URL
If your backend runs on a different port, edit `public/index.html`:
```javascript
const API_BASE_URL = 'http://localhost:3000';  // Change port here
```

### Modify Styling
All styles are in the `<style>` section of `public/index.html`:
- Colors: Change `#667eea` and `#764ba2` for different theme
- Layout: Modify `.main-grid` for different card arrangement
- Spacing: Adjust padding and margin values

---

## Summary

✅ **Complete frontend included**
✅ **All 3 API features with UI**
✅ **Modern, responsive design**
✅ **Real-time API integration**
✅ **Production-ready interface**
✅ **Easy to use - no installation needed**
✅ **Works with existing backend**

**Enjoy your full-stack Shipping Charge Estimator!** 🚀
