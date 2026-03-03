import { TransportMode } from '../../types/common.types';
import { ITransportStrategy } from './ITransportStrategy';

export class MiniVanStrategy implements ITransportStrategy {
  private readonly RATE_PER_KM_PER_KG = 3;
  private readonly MIN_DISTANCE = 0;
  private readonly MAX_DISTANCE = 100;

  getMode(): TransportMode {
    return TransportMode.MINI_VAN;
  }

  calculateCost(distance: number, weight: number): number {
    return distance * weight * this.RATE_PER_KM_PER_KG;
  }

  isApplicable(distance: number): boolean {
    return distance >= this.MIN_DISTANCE && distance < this.MAX_DISTANCE;
  }
}
