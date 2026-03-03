import { TransportMode, DeliverySpeed } from '../types/common.types';

export const SHIPPING_POLICIES = [
  {
    transportMode: TransportMode.MINI_VAN,
    minDistance: 0,
    maxDistance: 100,
    ratePerKmPerKg: 3
  },
  {
    transportMode: TransportMode.TRUCK,
    minDistance: 100,
    maxDistance: 500,
    ratePerKmPerKg: 2
  },
  {
    transportMode: TransportMode.AEROPLANE,
    minDistance: 500,
    maxDistance: Infinity,
    ratePerKmPerKg: 1
  }
];

export const DELIVERY_SPEED_CHARGES = [
  {
    speed: DeliverySpeed.STANDARD,
    baseCharge: 10,
    extraChargePerKg: 0
  },
  {
    speed: DeliverySpeed.EXPRESS,
    baseCharge: 10,
    extraChargePerKg: 1.2
  }
];

export const CACHE_TTL = {
  WAREHOUSE: 300,
  SHIPPING: 180
};

export const ERROR_MESSAGES = {
  SELLER_NOT_FOUND: 'Seller not found',
  CUSTOMER_NOT_FOUND: 'Customer not found',
  PRODUCT_NOT_FOUND: 'Product not found',
  WAREHOUSE_NOT_FOUND: 'Warehouse not found',
  NO_ACTIVE_WAREHOUSES: 'No active warehouses available',
  INVALID_DELIVERY_SPEED: 'Invalid delivery speed. Must be "standard" or "express"',
  INVALID_LOCATION: 'Invalid geo-location coordinates',
  MISSING_PARAMETERS: 'Missing required parameters',
  INTERNAL_SERVER_ERROR: 'Internal server error'
};
