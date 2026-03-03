import { GeoLocation } from '../../types/common.types';

export class GeoDistanceService {
  private readonly EARTH_RADIUS_KM = 6371;

  calculateDistance(from: GeoLocation, to: GeoLocation): number {
    const lat1Rad = this.degreesToRadians(from.latitude);
    const lat2Rad = this.degreesToRadians(to.latitude);
    const deltaLat = this.degreesToRadians(to.latitude - from.latitude);
    const deltaLon = this.degreesToRadians(to.longitude - from.longitude);

    const a =
      Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
      Math.cos(lat1Rad) *
        Math.cos(lat2Rad) *
        Math.sin(deltaLon / 2) *
        Math.sin(deltaLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance = this.EARTH_RADIUS_KM * c;

    return Math.round(distance * 100) / 100;
  }

  private degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  isValidLocation(location: GeoLocation): boolean {
    if (!location || location === null) {
      return false;
    }
    return (
      typeof location.latitude === 'number' &&
      typeof location.longitude === 'number' &&
      location.latitude >= -90 &&
      location.latitude <= 90 &&
      location.longitude >= -180 &&
      location.longitude <= 180
    );
  }
}
