import request from 'supertest';
import { createApp } from '../../src/app';
import { Application } from 'express';

describe('API Integration Tests', () => {
  let app: Application;

  beforeAll(() => {
    app = createApp();
  });

  describe('GET /health', () => {
    it('should return health check status', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('running');
    });
  });

  describe('GET /api/v1/warehouse/nearest', () => {
    it('should return nearest warehouse for valid seller and product', async () => {
      const response = await request(app)
        .get('/api/v1/warehouse/nearest')
        .query({ sellerId: 'seller-001', productId: 'prod-001' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.warehouse).toBeDefined();
      expect(response.body.data.warehouse.id).toBe('wh-001');
    });

    it('should return 400 for missing parameters', async () => {
      const response = await request(app)
        .get('/api/v1/warehouse/nearest')
        .query({ sellerId: 'seller-001' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 404 for invalid seller', async () => {
      const response = await request(app)
        .get('/api/v1/warehouse/nearest')
        .query({ sellerId: 'invalid-seller', productId: 'prod-001' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/v1/shipping-charge', () => {
    it('should calculate shipping charge for standard delivery', async () => {
      const response = await request(app)
        .get('/api/v1/shipping-charge')
        .query({
          warehouseId: 'wh-001',
          customerId: 'cust-001',
          deliverySpeed: 'standard'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.totalShippingCharge).toBeGreaterThan(0);
      expect(response.body.data.deliverySpeed).toBe('standard');
    });

    it('should calculate shipping charge for express delivery', async () => {
      const response = await request(app)
        .get('/api/v1/shipping-charge')
        .query({
          warehouseId: 'wh-001',
          customerId: 'cust-002',
          deliverySpeed: 'express'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.deliverySpeed).toBe('express');
    });

    it('should return 400 for missing parameters', async () => {
      const response = await request(app)
        .get('/api/v1/shipping-charge')
        .query({ warehouseId: 'wh-001' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 404 for invalid warehouse', async () => {
      const response = await request(app)
        .get('/api/v1/shipping-charge')
        .query({
          warehouseId: 'invalid-wh',
          customerId: 'cust-001',
          deliverySpeed: 'standard'
        });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/v1/shipping-charge/calculate', () => {
    it('should calculate combined shipping charge with product', async () => {
      const response = await request(app)
        .post('/api/v1/shipping-charge/calculate')
        .send({
          sellerId: 'seller-001',
          customerId: 'cust-001',
          deliverySpeed: 'express',
          productId: 'prod-001'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.shippingCharge).toBeGreaterThan(0);
      expect(response.body.data.nearestWarehouse).toBeDefined();
      expect(response.body.data.shippingDetails).toBeDefined();
    });

    it('should calculate combined shipping charge without product', async () => {
      const response = await request(app)
        .post('/api/v1/shipping-charge/calculate')
        .send({
          sellerId: 'seller-001',
          customerId: 'cust-002',
          deliverySpeed: 'standard'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.shippingCharge).toBeGreaterThan(0);
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/v1/shipping-charge/calculate')
        .send({
          sellerId: 'seller-001'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 404 for invalid seller', async () => {
      const response = await request(app)
        .post('/api/v1/shipping-charge/calculate')
        .send({
          sellerId: 'invalid-seller',
          customerId: 'cust-001',
          deliverySpeed: 'standard'
        });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('404 handler', () => {
    it('should return 404 for non-existent route', async () => {
      const response = await request(app).get('/api/v1/non-existent');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });
});
