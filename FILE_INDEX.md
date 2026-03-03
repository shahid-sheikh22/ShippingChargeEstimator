# 📂 Project File Index

## Documentation Files

- **README.md** - Complete project documentation with setup, API docs, and architecture
- **PROJECT_SUMMARY.md** - Executive summary of project completion
- **QUICK_START.md** - 5-minute quick start guide
- **ARCHITECTURE.md** - Detailed architecture and design patterns documentation
- **API_TEST_RESULTS.md** - Comprehensive API test results and validation

---

## Source Code Structure (33 files)

### Entry Points
- `src/server.ts` - Application server entry point
- `src/app.ts` - Express app configuration and dependency injection

### Domain Layer (9 files)

#### Entities (`src/domain/entities/`)
- `Customer.ts` - Customer entity with business attributes
- `Seller.ts` - Seller entity with GST, location
- `Product.ts` - Product entity with weight, dimensions
- `Warehouse.ts` - Warehouse entity with geo-location
- `ShippingPolicy.ts` - Shipping rules and calculations

#### Interfaces (`src/domain/interfaces/`)
- `ICustomerRepository.ts` - Customer repository contract
- `ISellerRepository.ts` - Seller repository contract
- `IProductRepository.ts` - Product repository contract
- `IWarehouseRepository.ts` - Warehouse repository contract

### Application Layer (8 files)

#### Services (`src/application/services/`)
- `ShippingService.ts` - Shipping charge calculation logic
- `WarehouseService.ts` - Warehouse finding and selection logic

#### Strategies (`src/application/strategies/`)
- `ITransportStrategy.ts` - Transport strategy interface
- `MiniVanStrategy.ts` - Mini van transport (0-100 km)
- `TruckStrategy.ts` - Truck transport (100-500 km)
- `AeroplaneStrategy.ts` - Aeroplane transport (500+ km)
- `TransportStrategyFactory.ts` - Factory for creating strategies

### Infrastructure Layer (9 files)

#### Repositories (`src/infrastructure/repositories/`)
- `InMemoryCustomerRepository.ts` - In-memory customer data store
- `InMemorySellerRepository.ts` - In-memory seller data store
- `InMemoryProductRepository.ts` - In-memory product data store
- `InMemoryWarehouseRepository.ts` - In-memory warehouse data store

#### Cache (`src/infrastructure/cache/`)
- `CacheService.ts` - Caching implementation with node-cache

#### Utilities (`src/infrastructure/utils/`)
- `GeoDistanceService.ts` - Haversine distance calculation

### Presentation Layer (7 files)

#### Controllers (`src/presentation/controllers/`)
- `WarehouseController.ts` - Warehouse API request handlers
- `ShippingController.ts` - Shipping API request handlers

#### Routes (`src/presentation/routes/`)
- `warehouseRoutes.ts` - Warehouse endpoint definitions
- `shippingRoutes.ts` - Shipping endpoint definitions

#### Middlewares (`src/presentation/middlewares/`)
- `AppError.ts` - Custom error classes
- `errorHandler.ts` - Global error handling middleware
- `asyncHandler.ts` - Async route handler wrapper

### Configuration & Types (2 files)
- `src/config/constants.ts` - Business rules and constants
- `src/types/common.types.ts` - Shared TypeScript types

---

## Test Files (6 files)

### Unit Tests (`tests/`)

#### Services
- `services/ShippingService.test.ts` (7 tests)
- `services/WarehouseService.test.ts` (9 tests)

#### Utilities
- `utils/GeoDistanceService.test.ts` (7 tests)

#### Strategies
- `strategies/TransportStrategy.test.ts` (9 tests)

#### Cache
- `cache/CacheService.test.ts` (9 tests)

### Integration Tests
- `integration/api.test.ts` (13 tests)

**Total: 54 tests, 100% pass rate**

---

## Configuration Files

- `package.json` - NPM dependencies and scripts
- `tsconfig.json` - TypeScript compiler configuration
- `jest.config.js` - Jest testing framework configuration
- `.env` - Environment variables
- `.env.example` - Environment variables template
- `.gitignore` - Git ignore rules

---

## Helper Files

- `test-apis.js` - Manual API testing script
- `README.md` - Main documentation

---

## Generated Files (after build)

### TypeScript Compilation
- `dist/` - Compiled JavaScript files (mirrors src structure)
  - All .ts files compiled to .js
  - Source maps (.js.map)
  - Type declarations (.d.ts)

### Test Coverage
- `coverage/` - Jest coverage reports
  - HTML coverage report
  - LCOV format
  - Text summary

---

## Statistics

### Code Metrics
- **Total Source Files:** 33
- **Lines of Code:** ~2,500
- **Test Files:** 6
- **Test Cases:** 54
- **Documentation Files:** 5
- **Dependencies:** 20+

### Test Coverage
- **Statements:** 82.89%
- **Branches:** 79.36%
- **Functions:** 75.82%
- **Lines:** 83.84%

---

## File Size Breakdown

### Source Code
| Layer | Files | Approx. Size |
|-------|-------|--------------|
| Domain | 9 | ~600 lines |
| Application | 8 | ~500 lines |
| Infrastructure | 9 | ~800 lines |
| Presentation | 7 | ~600 lines |
| **Total** | **33** | **~2,500 lines** |

### Tests
| Category | Files | Tests | Lines |
|----------|-------|-------|-------|
| Unit Tests | 5 | 41 | ~800 |
| Integration | 1 | 13 | ~200 |
| **Total** | **6** | **54** | **~1,000** |

### Documentation
| File | Purpose | Lines |
|------|---------|-------|
| README.md | Main docs | ~900 |
| ARCHITECTURE.md | Design docs | ~600 |
| PROJECT_SUMMARY.md | Summary | ~400 |
| QUICK_START.md | Quick guide | ~250 |
| API_TEST_RESULTS.md | Test results | ~300 |
| **Total** | | **~2,450** |

---

## Project Totals

```
Total Project Size:
├── Source Code:      ~2,500 lines
├── Tests:            ~1,000 lines
├── Documentation:    ~2,450 lines
└── Configuration:    ~200 lines
                      ─────────────
Total:                ~6,150 lines
```

---

## File Dependencies Graph

```
server.ts
  └── app.ts
       ├── Controllers
       │    ├── WarehouseController
       │    │    ├── WarehouseService
       │    │    ├── SellerRepository
       │    │    ├── ProductRepository
       │    │    └── CacheService
       │    │
       │    └── ShippingController
       │         ├── ShippingService
       │         ├── WarehouseService
       │         ├── SellerRepository
       │         ├── ProductRepository
       │         └── CacheService
       │
       ├── Services
       │    ├── WarehouseService
       │    │    ├── WarehouseRepository
       │    │    ├── ProductRepository
       │    │    └── GeoDistanceService
       │    │
       │    └── ShippingService
       │         ├── WarehouseRepository
       │         ├── CustomerRepository
       │         ├── ProductRepository
       │         ├── GeoDistanceService
       │         └── TransportStrategyFactory
       │
       ├── Repositories
       │    ├── InMemoryCustomerRepository
       │    ├── InMemorySellerRepository
       │    ├── InMemoryProductRepository
       │    └── InMemoryWarehouseRepository
       │
       └── Utilities
            ├── GeoDistanceService
            ├── CacheService
            └── TransportStrategies
```

---

## API Endpoints → File Mapping

| Endpoint | Controller | Service | Repositories |
|----------|------------|---------|-------------|
| GET /health | app.ts | - | - |
| GET /api/v1/warehouse/nearest | WarehouseController | WarehouseService | Seller, Product, Warehouse |
| GET /api/v1/shipping-charge | ShippingController | ShippingService | Warehouse, Customer |
| POST /api/v1/shipping-charge/calculate | ShippingController | ShippingService + WarehouseService | All |

---

## Quick File Finder

### Need to modify pricing?
→ `src/config/constants.ts`

### Need to add new transport mode?
→ `src/application/strategies/` (create new strategy)

### Need to change distance calculation?
→ `src/infrastructure/utils/GeoDistanceService.ts`

### Need to add database?
→ `src/infrastructure/repositories/` (implement IRepository interfaces)

### Need to modify API responses?
→ `src/presentation/controllers/`

### Need to add new entity?
→ `src/domain/entities/` + `src/domain/interfaces/`

---

## Build Output

After running `npm run build`, the `dist/` folder contains:

```
dist/
├── app.js & app.d.ts
├── server.js & server.d.ts
├── config/
├── domain/
├── application/
├── infrastructure/
└── presentation/
```

All TypeScript files are compiled to JavaScript with:
- Source maps (.js.map)
- Type declarations (.d.ts)
- Declaration maps (.d.ts.map)

---

## Module System

- **Module Type:** CommonJS
- **Target:** ES2020
- **Module Resolution:** Node
- **Strict Mode:** Enabled
- **ESM Interop:** Enabled

---

**File Index Status:** ✅ Complete

*All 33 source files, 6 test files, and 5 documentation files accounted for*
