import NodeCache from 'node-cache';
import { CACHE_TTL } from '../../config/constants';

export class CacheService {
  private cache: NodeCache;

  constructor(ttlSeconds: number = CACHE_TTL.WAREHOUSE) {
    this.cache = new NodeCache({
      stdTTL: ttlSeconds,
      checkperiod: ttlSeconds * 0.2,
      useClones: false
    });
  }

  get<T>(key: string): T | undefined {
    return this.cache.get<T>(key);
  }

  set<T>(key: string, value: T, ttl?: number): boolean {
    return this.cache.set<T>(key, value, ttl || 0);
  }

  del(key: string | string[]): number {
    return this.cache.del(key);
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  flush(): void {
    this.cache.flushAll();
  }

  getStats() {
    return this.cache.getStats();
  }

  generateWarehouseCacheKey(location: { latitude: number; longitude: number }): string {
    return `warehouse:nearest:${location.latitude.toFixed(4)}:${location.longitude.toFixed(4)}`;
  }

  generateShippingCacheKey(
    warehouseId: string,
    customerId: string,
    deliverySpeed: string,
    weight: number
  ): string {
    return `shipping:${warehouseId}:${customerId}:${deliverySpeed}:${weight}`;
  }
}
