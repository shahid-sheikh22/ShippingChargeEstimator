import { TransportMode } from '../../types/common.types';
import { ITransportStrategy } from './ITransportStrategy';

export class TruckStrategy implements ITransportStrategy {
  private readonly RATE_PER_KM_PER_KG = 2;
  private readonly MIN_DISTANCE = 100;
  private readonly MAX_DISTANCE = 500;

  getMode(): TransportMode {
    return TransportMode.TRUCK;
  }

  calculateCost(distance: number, weight: number): number {
    return distance * weight * this.RATE_PER_KM_PER_KG;
  }

  isApplicable(distance: number): boolean {
    return distance >= this.MIN_DISTANCE && distance < this.MAX_DISTANCE;
  }
}
