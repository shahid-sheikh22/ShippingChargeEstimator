import { TransportStrategyFactory } from '../../src/application/strategies/TransportStrategyFactory';
import { TransportMode } from '../../src/types/common.types';

describe('TransportStrategyFactory', () => {
  let factory: TransportStrategyFactory;

  beforeEach(() => {
    factory = new TransportStrategyFactory();
  });

  describe('getStrategy', () => {
    it('should return MiniVan strategy for distance < 100 km', () => {
      const strategy = factory.getStrategy(50);

      expect(strategy.getMode()).toBe(TransportMode.MINI_VAN);
    });

    it('should return Truck strategy for distance between 100-500 km', () => {
      const strategy = factory.getStrategy(250);

      expect(strategy.getMode()).toBe(TransportMode.TRUCK);
    });

    it('should return Aeroplane strategy for distance > 500 km', () => {
      const strategy = factory.getStrategy(750);

      expect(strategy.getMode()).toBe(TransportMode.AEROPLANE);
    });

    it('should return MiniVan for distance at 0 km boundary', () => {
      const strategy = factory.getStrategy(0);

      expect(strategy.getMode()).toBe(TransportMode.MINI_VAN);
    });

    it('should return Truck for distance at 100 km boundary', () => {
      const strategy = factory.getStrategy(100);

      expect(strategy.getMode()).toBe(TransportMode.TRUCK);
    });

    it('should return Aeroplane for distance at 500 km boundary', () => {
      const strategy = factory.getStrategy(500);

      expect(strategy.getMode()).toBe(TransportMode.AEROPLANE);
    });
  });

  describe('cost calculation', () => {
    it('should calculate cost correctly for MiniVan (50km, 2kg)', () => {
      const strategy = factory.getStrategy(50);
      const cost = strategy.calculateCost(50, 2);

      expect(cost).toBe(300);
    });

    it('should calculate cost correctly for Truck (200km, 5kg)', () => {
      const strategy = factory.getStrategy(200);
      const cost = strategy.calculateCost(200, 5);

      expect(cost).toBe(2000);
    });

    it('should calculate cost correctly for Aeroplane (600km, 3kg)', () => {
      const strategy = factory.getStrategy(600);
      const cost = strategy.calculateCost(600, 3);

      expect(cost).toBe(1800);
    });
  });
});
