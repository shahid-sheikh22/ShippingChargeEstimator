import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { InMemoryCustomerRepository } from './infrastructure/repositories/InMemoryCustomerRepository';
import { InMemorySellerRepository } from './infrastructure/repositories/InMemorySellerRepository';
import { InMemoryProductRepository } from './infrastructure/repositories/InMemoryProductRepository';
import { InMemoryWarehouseRepository } from './infrastructure/repositories/InMemoryWarehouseRepository';
import { GeoDistanceService } from './infrastructure/utils/GeoDistanceService';
import { WarehouseService } from './application/services/WarehouseService';
import { ShippingService } from './application/services/ShippingService';
import { WarehouseController } from './presentation/controllers/WarehouseController';
import { ShippingController } from './presentation/controllers/ShippingController';
import { createWarehouseRoutes } from './presentation/routes/warehouseRoutes';
import { createShippingRoutes } from './presentation/routes/shippingRoutes';
import { errorHandler } from './presentation/middlewares/errorHandler';
import { CacheService } from './infrastructure/cache/CacheService';

export const createApp = (): Application => {
  const app = express();

  app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  }));
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use(express.static(path.join(__dirname, '../public')));

  const customerRepository = new InMemoryCustomerRepository();
  const sellerRepository = new InMemorySellerRepository();
  const productRepository = new InMemoryProductRepository();
  const warehouseRepository = new InMemoryWarehouseRepository();

  const geoDistanceService = new GeoDistanceService();
  const cacheService = new CacheService();

  const warehouseService = new WarehouseService(
    warehouseRepository,
    productRepository,
    geoDistanceService
  );

  const shippingService = new ShippingService(
    warehouseRepository,
    customerRepository,
    productRepository,
    geoDistanceService
  );

  const warehouseController = new WarehouseController(
    warehouseService,
    sellerRepository,
    productRepository,
    cacheService
  );

  const shippingController = new ShippingController(
    shippingService,
    warehouseService,
    sellerRepository,
    productRepository,
    cacheService
  );

  app.get('/health', (req, res) => {
    res.json({
      success: true,
      message: 'Shipping Charge Estimator API is running',
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api/v1/warehouse', createWarehouseRoutes(warehouseController));
  app.use('/api/v1/shipping-charge', createShippingRoutes(shippingController));

  app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
  });

  app.use((req, res) => {
    if (req.path.startsWith('/api')) {
      res.status(404).json({
        success: false,
        error: {
          message: 'Route not found',
          statusCode: 404
        }
      });
    } else {
      res.sendFile(path.join(__dirname, '../public/index.html'));
    }
  });

  app.use(errorHandler);

  return app;
};
