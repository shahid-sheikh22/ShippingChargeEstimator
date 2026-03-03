import { CacheService } from '../../src/infrastructure/cache/CacheService';

describe('CacheService', () => {
  let cacheService: CacheService;

  beforeEach(() => {
    cacheService = new CacheService(10);
  });

  afterEach(() => {
    cacheService.flush();
  });

  describe('set and get', () => {
    it('should store and retrieve value', () => {
      const key = 'test-key';
      const value = { data: 'test-value' };

      cacheService.set(key, value);
      const result = cacheService.get(key);

      expect(result).toEqual(value);
    });

    it('should return undefined for non-existent key', () => {
      const result = cacheService.get('non-existent');

      expect(result).toBeUndefined();
    });
  });

  describe('has', () => {
    it('should return true for existing key', () => {
      const key = 'test-key';
      cacheService.set(key, 'value');

      expect(cacheService.has(key)).toBe(true);
    });

    it('should return false for non-existent key', () => {
      expect(cacheService.has('non-existent')).toBe(false);
    });
  });

  describe('del', () => {
    it('should delete existing key', () => {
      const key = 'test-key';
      cacheService.set(key, 'value');

      const deleted = cacheService.del(key);

      expect(deleted).toBe(1);
      expect(cacheService.has(key)).toBe(false);
    });

    it('should return 0 for non-existent key', () => {
      const deleted = cacheService.del('non-existent');

      expect(deleted).toBe(0);
    });
  });

  describe('flush', () => {
    it('should clear all cached data', () => {
      cacheService.set('key1', 'value1');
      cacheService.set('key2', 'value2');

      cacheService.flush();

      expect(cacheService.has('key1')).toBe(false);
      expect(cacheService.has('key2')).toBe(false);
    });
  });

  describe('cache key generators', () => {
    it('should generate warehouse cache key', () => {
      const location = { latitude: 28.6139, longitude: 77.2090 };
      const key = cacheService.generateWarehouseCacheKey(location);

      expect(key).toContain('warehouse:nearest');
      expect(key).toContain('28.6139');
      expect(key).toContain('77.2090');
    });

    it('should generate shipping cache key', () => {
      const key = cacheService.generateShippingCacheKey(
        'wh-001',
        'cust-001',
        'express',
        2
      );

      expect(key).toBe('shipping:wh-001:cust-001:express:2');
    });
  });
});
