import { GeoDistanceService } from '../../src/infrastructure/utils/GeoDistanceService';

describe('GeoDistanceService', () => {
  let geoDistanceService: GeoDistanceService;

  beforeEach(() => {
    geoDistanceService = new GeoDistanceService();
  });

  describe('calculateDistance', () => {
    it('should calculate distance between two locations correctly', () => {
      const delhi = { latitude: 28.6139, longitude: 77.2090 };
      const mumbai = { latitude: 19.0760, longitude: 72.8777 };

      const distance = geoDistanceService.calculateDistance(delhi, mumbai);

      expect(distance).toBeGreaterThan(1100);
      expect(distance).toBeLessThan(1200);
    });

    it('should return 0 for same location', () => {
      const location = { latitude: 28.6139, longitude: 77.2090 };

      const distance = geoDistanceService.calculateDistance(location, location);

      expect(distance).toBe(0);
    });

    it('should handle locations across meridian', () => {
      const london = { latitude: 51.5074, longitude: -0.1278 };
      const paris = { latitude: 48.8566, longitude: 2.3522 };

      const distance = geoDistanceService.calculateDistance(london, paris);

      expect(distance).toBeGreaterThan(300);
      expect(distance).toBeLessThan(400);
    });
  });

  describe('isValidLocation', () => {
    it('should return true for valid location', () => {
      const validLocation = { latitude: 28.6139, longitude: 77.2090 };

      expect(geoDistanceService.isValidLocation(validLocation)).toBe(true);
    });

    it('should return false for latitude out of range', () => {
      const invalidLocation = { latitude: 91, longitude: 77.2090 };

      expect(geoDistanceService.isValidLocation(invalidLocation)).toBe(false);
    });

    it('should return false for longitude out of range', () => {
      const invalidLocation = { latitude: 28.6139, longitude: 181 };

      expect(geoDistanceService.isValidLocation(invalidLocation)).toBe(false);
    });

    it('should return false for null location', () => {
      expect(geoDistanceService.isValidLocation(null as any)).toBe(false);
    });
  });
});
