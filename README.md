# E-Commerce Shipping Charge Estimator

A production-grade backend system for calculating shipping charges in an e-commerce logistics platform. Built with TypeScript, Express.js, and clean architecture principles.

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Business Logic](#business-logic)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Design Patterns](#design-patterns)
- [Assumptions](#assumptions)

## ✨ Features

- **Full-Stack Application**: Complete backend API + Modern frontend web interface
- **Nearest Warehouse Detection**: Find the closest warehouse to a seller's location using Haversine formula
- **Dynamic Shipping Calculation**: Calculate shipping charges based on distance, weight, and delivery speed
- **Transport Mode Selection**: Automatically selects optimal transport mode (Mini Van, Truck, or Aeroplane)
- **Delivery Speed Options**: Support for standard and express delivery with differential pricing
- **Beautiful Web UI**: Responsive, modern frontend with gradient design and real-time updates
- **Caching Layer**: Built-in caching for improved performance
- **Comprehensive Error Handling**: Graceful error handling with meaningful error messages
- **Full Test Coverage**: Unit and integration tests with Jest
- **Clean Architecture**: Separation of concerns with layered architecture

## 🏗️ Architecture

The system follows **Clean Architecture** principles with clear separation between layers:

```
┌─────────────────────────────────────────────────────────┐
│                  Presentation Layer                     │
│              (Controllers, Routes, Middleware)          │
├─────────────────────────────────────────────────────────┤
│                  Application Layer                      │
│            (Services, Business Logic, Strategies)       │
├─────────────────────────────────────────────────────────┤
│                    Domain Layer                         │
│              (Entities, Interfaces, Types)              │
├─────────────────────────────────────────────────────────┤
│                 Infrastructure Layer                    │
│           (Repositories, Cache, Utilities)              │
└─────────────────────────────────────────────────────────┘
```

### Design Patterns Used

1. **Strategy Pattern**: Transport mode selection (MiniVanStrategy, TruckStrategy, AeroplaneStrategy)
2. **Repository Pattern**: Data access abstraction
3. **Factory Pattern**: TransportStrategyFactory for creating appropriate transport strategies
4. **Singleton Pattern**: CacheService for centralized caching
5. **Dependency Injection**: Loose coupling between components

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Testing**: Jest + Supertest
- **Caching**: node-cache
- **Security**: Helmet.js
- **CORS**: cors
- **Data Storage**: In-memory repositories (easily replaceable with database)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jumbotail-project
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Build the project:
```bash
npm run build
```

5. Start the development server:
```bash
npm run dev
```

The server will start at `http://localhost:3000`

6. **Open the frontend in your browser:**
```
http://localhost:3000
```

You'll see a beautiful web interface with all shipping calculation features!

### Production Build

```bash
npm run build
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/v1
```

### Endpoints

#### 1. Health Check
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "Shipping Charge Estimator API is running",
  "timestamp": "2026-03-02T10:30:00.000Z"
}
```

---

#### 2. Get Nearest Warehouse
```http
GET /api/v1/warehouse/nearest?sellerId=<sellerId>&productId=<productId>
```

**Query Parameters:**
- `sellerId` (required): ID of the seller
- `productId` (required): ID of the product

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "warehouse": {
      "id": "wh-001",
      "name": "Delhi North Warehouse",
      "code": "DLH-N-001",
      "location": {
        "latitude": 28.7041,
        "longitude": 77.1025
      },
      "city": "Delhi",
      "state": "Delhi",
      "isActive": true
    },
    "fromCache": false
  }
}
```

**Error Responses:**
- `400`: Missing parameters
- `404`: Seller or product not found

---

#### 3. Get Shipping Charge
```http
GET /api/v1/shipping-charge?warehouseId=<warehouseId>&customerId=<customerId>&deliverySpeed=<speed>
```

**Query Parameters:**
- `warehouseId` (required): ID of the warehouse
- `customerId` (required): ID of the customer
- `deliverySpeed` (required): `standard` or `express`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "distance": 1149.23,
    "weight": 1,
    "transportMode": "aeroplane",
    "deliverySpeed": "express",
    "baseShippingCost": 1149.23,
    "deliverySpeedCharge": 11.2,
    "totalShippingCharge": 1160.43,
    "breakdown": {
      "distanceCharge": 1149.23,
      "speedBaseCharge": 10,
      "speedExtraCharge": 1.2
    },
    "fromCache": false
  }
}
```

**Error Responses:**
- `400`: Missing parameters or invalid delivery speed
- `404`: Warehouse or customer not found

---

#### 4. Calculate Combined Shipping
```http
POST /api/v1/shipping-charge/calculate
```

**Request Body:**
```json
{
  "sellerId": "seller-001",
  "customerId": "cust-001",
  "deliverySpeed": "express",
  "productId": "prod-001"
}
```

**Fields:**
- `sellerId` (required): ID of the seller
- `customerId` (required): ID of the customer
- `deliverySpeed` (required): `standard` or `express`
- `productId` (optional): ID of specific product (if not provided, uses default weight)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "shippingCharge": 1160.43,
    "shippingDetails": {
      "distance": 1149.23,
      "weight": 8.5,
      "transportMode": "aeroplane",
      "deliverySpeed": "express",
      "baseShippingCost": 9768.46,
      "deliverySpeedCharge": 20.2,
      "totalShippingCharge": 9788.66,
      "breakdown": {
        "distanceCharge": 9768.46,
        "speedBaseCharge": 10,
        "speedExtraCharge": 10.2
      }
    },
    "nearestWarehouse": {
      "id": "wh-001",
      "name": "Delhi North Warehouse",
      "code": "DLH-N-001",
      "location": {
        "latitude": 28.7041,
        "longitude": 77.1025
      },
      "city": "Delhi",
      "state": "Delhi"
    }
  }
}
```

**Error Responses:**
- `400`: Missing required fields
- `404`: Seller, customer, product, or warehouse not found

---

### Sample Data

The system comes pre-loaded with sample data:

**Sellers:**
- `seller-001`: Amit Electronics (Delhi)
- `seller-002`: Fashion Hub (Mumbai)

**Customers:**
- `cust-001`: Kumar Kirana Store (Delhi)
- `cust-002`: Sharma Retail Hub (Mumbai)
- `cust-003`: Patel Trading Co (Bangalore)

**Products:**
- `prod-001`: Samsung LED TV 43 inch (8.5 kg)
- `prod-002`: Sony Headphones (0.5 kg)
- `prod-003`: Cotton T-Shirt Pack (1.2 kg)
- `prod-004`: Laptop Dell Inspiron (2.3 kg)

**Warehouses:**
- `wh-001`: Delhi North Warehouse
- `wh-002`: Mumbai Central Warehouse
- `wh-003`: Bangalore Tech Park Warehouse
- `wh-004`: Chennai Port Warehouse
- `wh-005`: Kolkata East Warehouse

---

## 💼 Business Logic

### Transport Mode Selection

The system automatically selects transport mode based on distance:

| Distance Range | Transport Mode | Rate per km per kg |
|----------------|----------------|-------------------|
| 0 - 100 km     | Mini Van       | ₹3                |
| 100 - 500 km   | Truck          | ₹2                |
| 500+ km        | Aeroplane      | ₹1                |

### Delivery Speed Charges

| Delivery Speed | Base Charge | Extra Charge per kg |
|----------------|-------------|---------------------|
| Standard       | ₹10         | ₹0                  |
| Express        | ₹10         | ₹1.2                |

### Shipping Calculation Formula

```
Base Shipping Cost = Distance × Weight × Transport Rate

Delivery Speed Charge = Base Charge + (Extra Charge per kg × Weight)

Total Shipping Charge = Base Shipping Cost + Delivery Speed Charge
```

### Distance Calculation

The system uses the **Haversine Formula** to calculate great-circle distance between two points on Earth:

```
a = sin²(Δφ/2) + cos φ1 ⋅ cos φ2 ⋅ sin²(Δλ/2)
c = 2 ⋅ atan2(√a, √(1−a))
d = R ⋅ c
```

Where:
- φ is latitude
- λ is longitude
- R is Earth's radius (6,371 km)

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm test -- --coverage
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Test Coverage

The project includes comprehensive test coverage:

- **Unit Tests**: 
  - GeoDistanceService (distance calculation, location validation)
  - TransportStrategyFactory (strategy selection, cost calculation)
  - ShippingService (charge calculation, edge cases)
  - WarehouseService (nearest warehouse detection)
  - CacheService (caching operations)

- **Integration Tests**:
  - All API endpoints
  - Error handling
  - 404 routes

### Test Examples

```bash
# Example API test
npm test -- api.test.ts

# Example service test
npm test -- ShippingService.test.ts

# Example with verbose output
npm test -- --verbose
```

---

## 📁 Project Structure

```
shipping-charge-estimator/
├── src/
│   ├── config/
│   │   └── constants.ts              # Configuration constants
│   ├── domain/
│   │   ├── entities/                 # Domain entities
│   │   │   ├── Customer.ts
│   │   │   ├── Seller.ts
│   │   │   ├── Product.ts
│   │   │   ├── Warehouse.ts
│   │   │   └── ShippingPolicy.ts
│   │   └── interfaces/               # Repository interfaces
│   │       ├── ICustomerRepository.ts
│   │       ├── ISellerRepository.ts
│   │       ├── IProductRepository.ts
│   │       └── IWarehouseRepository.ts
│   ├── application/
│   │   ├── services/                 # Business logic services
│   │   │   ├── ShippingService.ts
│   │   │   └── WarehouseService.ts
│   │   └── strategies/               # Strategy pattern implementations
│   │       ├── ITransportStrategy.ts
│   │       ├── MiniVanStrategy.ts
│   │       ├── TruckStrategy.ts
│   │       ├── AeroplaneStrategy.ts
│   │       └── TransportStrategyFactory.ts
│   ├── infrastructure/
│   │   ├── repositories/             # Data access layer
│   │   │   ├── InMemoryCustomerRepository.ts
│   │   │   ├── InMemorySellerRepository.ts
│   │   │   ├── InMemoryProductRepository.ts
│   │   │   └── InMemoryWarehouseRepository.ts
│   │   ├── cache/
│   │   │   └── CacheService.ts       # Caching implementation
│   │   └── utils/
│   │       └── GeoDistanceService.ts # Haversine distance calculation
│   ├── presentation/
│   │   ├── controllers/              # HTTP request handlers
│   │   │   ├── WarehouseController.ts
│   │   │   └── ShippingController.ts
│   │   ├── routes/                   # Route definitions
│   │   │   ├── warehouseRoutes.ts
│   │   │   └── shippingRoutes.ts
│   │   └── middlewares/              # Express middlewares
│   │       ├── AppError.ts
│   │       ├── errorHandler.ts
│   │       └── asyncHandler.ts
│   ├── types/
│   │   └── common.types.ts           # TypeScript type definitions
│   ├── app.ts                        # Express app configuration
│   └── server.ts                     # Server entry point
├── tests/                            # Test files
│   ├── utils/
│   ├── services/
│   ├── strategies/
│   ├── cache/
│   └── integration/
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

---

## 🎨 Design Patterns

### 1. Strategy Pattern
Used for transport mode selection. Each transport type implements `ITransportStrategy`:

```typescript
interface ITransportStrategy {
  getMode(): TransportMode;
  calculateCost(distance: number, weight: number): number;
  isApplicable(distance: number): boolean;
}
```

### 2. Repository Pattern
Abstracts data access logic:

```typescript
interface IWarehouseRepository {
  findById(id: string): Promise<Warehouse | null>;
  findAll(): Promise<Warehouse[]>;
  findActive(): Promise<Warehouse[]>;
}
```

### 3. Factory Pattern
`TransportStrategyFactory` creates appropriate strategy based on distance:

```typescript
const strategy = factory.getStrategy(distance);
const cost = strategy.calculateCost(distance, weight);
```

### 4. Dependency Injection
Services receive dependencies through constructor:

```typescript
constructor(
  private warehouseRepository: IWarehouseRepository,
  private geoDistanceService: GeoDistanceService
) {}
```

---

## 📝 Assumptions

1. **Distance Calculation**:
   - Uses Haversine formula for great-circle distance
   - Assumes straight-line distance (doesn't account for actual road routes)
   - Distance is in kilometers

2. **Transport Selection**:
   - Transport mode is automatically selected based solely on distance
   - No consideration for product type, fragility, or special handling
   - Boundaries are inclusive: 100 km uses Truck, 500 km uses Aeroplane

3. **Pricing**:
   - Rates are fixed and don't vary by time, demand, or other factors
   - All prices are in Indian Rupees (₹)
   - No additional charges for fuel surcharge, handling, or packaging

4. **Warehouse Selection**:
   - Nearest warehouse is selected based on geo-distance
   - Product availability is assumed (inStock field exists but not enforced)
   - For product-specific requests, warehouse storing that product is returned

5. **Caching**:
   - Cache TTL is 300 seconds for warehouse lookups
   - Cache TTL is 180 seconds for shipping calculations
   - Cache key includes rounded coordinates (4 decimal places)

6. **Data Persistence**:
   - In-memory storage (data resets on server restart)
   - Can be easily replaced with database repositories
   - Suitable for demonstration and testing purposes

7. **Weight**:
   - Default weight is 1 kg when product is not specified
   - Weight is in kilograms
   - Zero weight is allowed (edge case)

8. **Delivery Speed**:
   - Only two options: standard and express
   - Express delivery adds fixed base charge + weight-based charge
   - No time-based delivery guarantees

9. **Error Handling**:
   - All API errors return JSON with consistent format
   - Invalid IDs return 404
   - Missing parameters return 400
   - Server errors return 500

10. **Security**:
    - No authentication/authorization implemented
    - Suitable for internal/trusted network use
    - Helmet.js provides basic security headers

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
CACHE_TTL=300
```

### Customizing Business Rules

To modify shipping rates, update `src/config/constants.ts`:

```typescript
export const SHIPPING_POLICIES = [
  {
    transportMode: TransportMode.MINI_VAN,
    minDistance: 0,
    maxDistance: 100,
    ratePerKmPerKg: 3
  },
  // ... add or modify policies
];
```

---

## 🚢 Deployment

### Docker (Optional)

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t shipping-estimator .
docker run -p 3000:3000 shipping-estimator
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Developer Notes

### Adding a New Transport Mode

1. Create new strategy class implementing `ITransportStrategy`
2. Register in `TransportStrategyFactory`
3. Add mode to `TransportMode` enum
4. Update constants in `constants.ts`

### Adding Database Support

1. Create new repository implementations (e.g., `PostgresWarehouseRepository`)
2. Implement the same interface (e.g., `IWarehouseRepository`)
3. Update dependency injection in `app.ts`
4. No changes needed in services or controllers!

### Performance Optimization

- Caching is enabled by default
- Consider Redis for distributed caching
- Add database indexes on frequently queried fields
- Implement rate limiting for production

---

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Contact: your-email@example.com

---

**Built with ❤️ using TypeScript, Express.js, and Clean Architecture principles**
