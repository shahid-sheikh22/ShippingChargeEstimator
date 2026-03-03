import { TransportMode } from '../../types/common.types';

export interface ITransportStrategy {
  getMode(): TransportMode;
  calculateCost(distance: number, weight: number): number;
  isApplicable(distance: number): boolean;
}
