import { ITransportStrategy } from './ITransportStrategy';
import { MiniVanStrategy } from './MiniVanStrategy';
import { TruckStrategy } from './TruckStrategy';
import { AeroplaneStrategy } from './AeroplaneStrategy';

export class TransportStrategyFactory {
  private strategies: ITransportStrategy[];

  constructor() {
    this.strategies = [
      new MiniVanStrategy(),
      new TruckStrategy(),
      new AeroplaneStrategy()
    ];
  }

  getStrategy(distance: number): ITransportStrategy {
    for (const strategy of this.strategies) {
      if (strategy.isApplicable(distance)) {
        return strategy;
      }
    }

    return this.strategies[this.strategies.length - 1];
  }
}
