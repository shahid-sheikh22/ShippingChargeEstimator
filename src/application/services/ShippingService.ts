import { ShippingCalculation } from '../../domain/entities/ShippingPolicy';
import { IWarehouseRepository } from '../../domain/interfaces/IWarehouseRepository';
import { ICustomerRepository } from '../../domain/interfaces/ICustomerRepository';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { GeoDistanceService } from '../../infrastructure/utils/GeoDistanceService';
import { TransportStrategyFactory } from '../strategies/TransportStrategyFactory';
import { DeliverySpeed } from '../../types/common.types';
import { DELIVERY_SPEED_CHARGES, ERROR_MESSAGES } from '../../config/constants';
import { NotFoundError, BadRequestError } from '../../presentation/middlewares/AppError';

export class ShippingService {
  private transportFactory: TransportStrategyFactory;

  constructor(
    private warehouseRepository: IWarehouseRepository,
    private customerRepository: ICustomerRepository,
    private productRepository: IProductRepository,
    private geoDistanceService: GeoDistanceService
  ) {
    this.transportFactory = new TransportStrategyFactory();
  }

  async calculateShippingCharge(
    warehouseId: string,
    customerId: string,
    deliverySpeed: DeliverySpeed,
    productWeight: number
  ): Promise<ShippingCalculation> {
    const warehouse = await this.warehouseRepository.findById(warehouseId);
    if (!warehouse) {
      throw new NotFoundError(ERROR_MESSAGES.WAREHOUSE_NOT_FOUND);
    }

    const customer = await this.customerRepository.findById(customerId);
    if (!customer) {
      throw new NotFoundError(ERROR_MESSAGES.CUSTOMER_NOT_FOUND);
    }

    if (!this.isValidDeliverySpeed(deliverySpeed)) {
      throw new BadRequestError(ERROR_MESSAGES.INVALID_DELIVERY_SPEED);
    }

    const distance = this.geoDistanceService.calculateDistance(
      warehouse.location,
      customer.location
    );

    const transportStrategy = this.transportFactory.getStrategy(distance);
    const baseShippingCost = transportStrategy.calculateCost(distance, productWeight);

    const speedChargeConfig = DELIVERY_SPEED_CHARGES.find(
      config => config.speed === deliverySpeed
    )!;

    const speedBaseCharge = speedChargeConfig.baseCharge;
    const speedExtraCharge = speedChargeConfig.extraChargePerKg
      ? speedChargeConfig.extraChargePerKg * productWeight
      : 0;

    const deliverySpeedCharge = speedBaseCharge + speedExtraCharge;
    const totalShippingCharge = baseShippingCost + deliverySpeedCharge;

    return {
      distance: Math.round(distance * 100) / 100,
      weight: productWeight,
      transportMode: transportStrategy.getMode(),
      deliverySpeed,
      baseShippingCost: Math.round(baseShippingCost * 100) / 100,
      deliverySpeedCharge: Math.round(deliverySpeedCharge * 100) / 100,
      totalShippingCharge: Math.round(totalShippingCharge * 100) / 100,
      breakdown: {
        distanceCharge: Math.round(baseShippingCost * 100) / 100,
        speedBaseCharge: Math.round(speedBaseCharge * 100) / 100,
        speedExtraCharge: Math.round(speedExtraCharge * 100) / 100
      }
    };
  }

  private isValidDeliverySpeed(speed: string): speed is DeliverySpeed {
    return Object.values(DeliverySpeed).includes(speed as DeliverySpeed);
  }
}
