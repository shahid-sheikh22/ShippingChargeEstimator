import { TransportMode, DeliverySpeed } from '../../types/common.types';

export interface ShippingPolicy {
  transportMode: TransportMode;
  minDistance: number;
  maxDistance: number;
  ratePerKmPerKg: number;
}

export interface DeliverySpeedCharge {
  speed: DeliverySpeed;
  baseCharge: number;
  extraChargePerKg?: number;
}

export interface ShippingCalculation {
  distance: number;
  weight: number;
  transportMode: TransportMode;
  deliverySpeed: DeliverySpeed;
  baseShippingCost: number;
  deliverySpeedCharge: number;
  totalShippingCharge: number;
  breakdown: {
    distanceCharge: number;
    speedBaseCharge: number;
    speedExtraCharge: number;
  };
}
