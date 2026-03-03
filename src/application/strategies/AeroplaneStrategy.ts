import { TransportMode } from '../../types/common.types';
import { ITransportStrategy } from './ITransportStrategy';

export class AeroplaneStrategy implements ITransportStrategy {
  private readonly RATE_PER_KM_PER_KG = 1;
  private readonly MIN_DISTANCE = 500;

  getMode(): TransportMode {
    return TransportMode.AEROPLANE;
  }

  calculateCost(distance: number, weight: number): number {
    return distance * weight * this.RATE_PER_KM_PER_KG;
  }

  isApplicable(distance: number): boolean {
    return distance >= this.MIN_DISTANCE;
  }
}
