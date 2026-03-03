import { ShippingService } from '../../src/application/services/ShippingService';
import { InMemoryWarehouseRepository } from '../../src/infrastructure/repositories/InMemoryWarehouseRepository';
import { InMemoryCustomerRepository } from '../../src/infrastructure/repositories/InMemoryCustomerRepository';
import { InMemoryProductRepository } from '../../src/infrastructure/repositories/InMemoryProductRepository';
import { GeoDistanceService } from '../../src/infrastructure/utils/GeoDistanceService';
import { DeliverySpeed, TransportMode } from '../../src/types/common.types';

describe('ShippingService', () => {
  let shippingService: ShippingService;
  let warehouseRepository: InMemoryWarehouseRepository;
  let customerRepository: InMemoryCustomerRepository;
  let productRepository: InMemoryProductRepository;
  let geoDistanceService: GeoDistanceService;

  beforeEach(() => {
    warehouseRepository = new InMemoryWarehouseRepository();
    customerRepository = new InMemoryCustomerRepository();
    productRepository = new InMemoryProductRepository();
    geoDistanceService = new GeoDistanceService();

    shippingService = new ShippingService(
      warehouseRepository,
      customerRepository,
      productRepository,
      geoDistanceService
    );
  });

  describe('calculateShippingCharge', () => {
    it('should calculate shipping charge with standard delivery', async () => {
      const result = await shippingService.calculateShippingCharge(
        'wh-001',
        'cust-001',
        DeliverySpeed.STANDARD,
        2
      );

      expect(result).toBeDefined();
      expect(result.deliverySpeed).toBe(DeliverySpeed.STANDARD);
      expect(result.weight).toBe(2);
      expect(result.totalShippingCharge).toBeGreaterThan(0);
      expect(result.breakdown.speedBaseCharge).toBe(10);
      expect(result.breakdown.speedExtraCharge).toBe(0);
    });

    it('should calculate shipping charge with express delivery', async () => {
      const result = await shippingService.calculateShippingCharge(
        'wh-001',
        'cust-002',
        DeliverySpeed.EXPRESS,
        5
      );

      expect(result).toBeDefined();
      expect(result.deliverySpeed).toBe(DeliverySpeed.EXPRESS);
      expect(result.weight).toBe(5);
      expect(result.breakdown.speedBaseCharge).toBe(10);
      expect(result.breakdown.speedExtraCharge).toBe(6);
      expect(result.totalShippingCharge).toBeGreaterThan(0);
    });

    it('should throw error for invalid warehouse', async () => {
      await expect(
        shippingService.calculateShippingCharge(
          'invalid-wh',
          'cust-001',
          DeliverySpeed.STANDARD,
          2
        )
      ).rejects.toThrow('Warehouse not found');
    });

    it('should throw error for invalid customer', async () => {
      await expect(
        shippingService.calculateShippingCharge(
          'wh-001',
          'invalid-cust',
          DeliverySpeed.STANDARD,
          2
        )
      ).rejects.toThrow('Customer not found');
    });

    it('should throw error for invalid delivery speed', async () => {
      await expect(
        shippingService.calculateShippingCharge(
          'wh-001',
          'cust-001',
          'invalid-speed' as DeliverySpeed,
          2
        )
      ).rejects.toThrow('Invalid delivery speed');
    });

    it('should use correct transport mode based on distance', async () => {
      const result = await shippingService.calculateShippingCharge(
        'wh-001',
        'cust-002',
        DeliverySpeed.STANDARD,
        1
      );

      expect(result.transportMode).toBe(TransportMode.AEROPLANE);
    });

    it('should calculate correctly for zero weight edge case', async () => {
      const result = await shippingService.calculateShippingCharge(
        'wh-001',
        'cust-001',
        DeliverySpeed.STANDARD,
        0
      );

      expect(result.totalShippingCharge).toBe(10);
      expect(result.baseShippingCost).toBe(0);
    });
  });
});
