import { WarehouseService } from '../../src/application/services/WarehouseService';
import { InMemoryWarehouseRepository } from '../../src/infrastructure/repositories/InMemoryWarehouseRepository';
import { InMemoryProductRepository } from '../../src/infrastructure/repositories/InMemoryProductRepository';
import { GeoDistanceService } from '../../src/infrastructure/utils/GeoDistanceService';

describe('WarehouseService', () => {
  let warehouseService: WarehouseService;
  let warehouseRepository: InMemoryWarehouseRepository;
  let productRepository: InMemoryProductRepository;
  let geoDistanceService: GeoDistanceService;

  beforeEach(() => {
    warehouseRepository = new InMemoryWarehouseRepository();
    productRepository = new InMemoryProductRepository();
    geoDistanceService = new GeoDistanceService();

    warehouseService = new WarehouseService(
      warehouseRepository,
      productRepository,
      geoDistanceService
    );
  });

  describe('findNearestWarehouse', () => {
    it('should find nearest warehouse to given location', async () => {
      const location = { latitude: 28.7041, longitude: 77.1025 };

      const result = await warehouseService.findNearestWarehouse(location);

      expect(result).toBeDefined();
      expect(result?.id).toBe('wh-001');
    });

    it('should throw error for invalid location', async () => {
      const invalidLocation = { latitude: 91, longitude: 77.1025 };

      await expect(
        warehouseService.findNearestWarehouse(invalidLocation)
      ).rejects.toThrow('Invalid geo-location coordinates');
    });

    it('should find correct nearest warehouse among multiple options', async () => {
      const location = { latitude: 19.0760, longitude: 72.8777 };

      const result = await warehouseService.findNearestWarehouse(location);

      expect(result).toBeDefined();
      expect(result?.id).toBe('wh-002');
    });
  });

  describe('findNearestWarehouseForProduct', () => {
    it('should find warehouse storing the product', async () => {
      const location = { latitude: 28.7041, longitude: 77.1025 };

      const result = await warehouseService.findNearestWarehouseForProduct(
        'prod-001',
        location
      );

      expect(result).toBeDefined();
      expect(result?.id).toBe('wh-001');
    });

    it('should throw error for non-existent product', async () => {
      const location = { latitude: 28.7041, longitude: 77.1025 };

      await expect(
        warehouseService.findNearestWarehouseForProduct('invalid-prod', location)
      ).rejects.toThrow('Product not found');
    });

    it('should throw error for invalid location', async () => {
      const invalidLocation = { latitude: 200, longitude: 77.1025 };

      await expect(
        warehouseService.findNearestWarehouseForProduct('prod-001', invalidLocation)
      ).rejects.toThrow('Invalid geo-location coordinates');
    });
  });

  describe('getWarehouseById', () => {
    it('should return warehouse for valid id', async () => {
      const result = await warehouseService.getWarehouseById('wh-001');

      expect(result).toBeDefined();
      expect(result?.id).toBe('wh-001');
      expect(result?.name).toBe('Delhi North Warehouse');
    });

    it('should return null for invalid id', async () => {
      const result = await warehouseService.getWarehouseById('invalid-wh');

      expect(result).toBeNull();
    });
  });

  describe('getAllActiveWarehouses', () => {
    it('should return all active warehouses', async () => {
      const result = await warehouseService.getAllActiveWarehouses();

      expect(result).toBeDefined();
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(wh => wh.isActive)).toBe(true);
    });
  });
});
