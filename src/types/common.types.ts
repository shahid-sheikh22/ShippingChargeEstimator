export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export enum DeliverySpeed {
  STANDARD = 'standard',
  EXPRESS = 'express'
}

export enum TransportMode {
  MINI_VAN = 'mini_van',
  TRUCK = 'truck',
  AEROPLANE = 'aeroplane'
}
