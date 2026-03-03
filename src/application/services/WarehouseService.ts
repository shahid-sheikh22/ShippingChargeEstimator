import { Warehouse } from '../../domain/entities/Warehouse';
import { IWarehouseRepository } from '../../domain/interfaces/IWarehouseRepository';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { GeoDistanceService } from '../../infrastructure/utils/GeoDistanceService';
import { GeoLocation } from '../../types/common.types';
import { ERROR_MESSAGES } from '../../config/constants';
import { NotFoundError, BadRequestError } from '../../presentation/middlewares/AppError';

export class WarehouseService {
  constructor(
    private warehouseRepository: IWarehouseRepository,
    private productRepository: IProductRepository,
    private geoDistanceService: GeoDistanceService
  ) {}

  async findNearestWarehouse(location: GeoLocation): Promise<Warehouse | null> {
    if (!this.geoDistanceService.isValidLocation(location)) {
      throw new BadRequestError(ERROR_MESSAGES.INVALID_LOCATION);
    }

    const activeWarehouses = await this.warehouseRepository.findActive();

    if (activeWarehouses.length === 0) {
      return null;
    }

    let nearestWarehouse = activeWarehouses[0];
    let minDistance = this.geoDistanceService.calculateDistance(
      location,
      nearestWarehouse.location
    );

    for (let i = 1; i < activeWarehouses.length; i++) {
      const warehouse = activeWarehouses[i];
      const distance = this.geoDistanceService.calculateDistance(
        location,
        warehouse.location
      );

      if (distance < minDistance) {
        minDistance = distance;
        nearestWarehouse = warehouse;
      }
    }

    return nearestWarehouse;
  }

  async findNearestWarehouseForProduct(
    productId: string,
    location: GeoLocation
  ): Promise<Warehouse | null> {
    if (!this.geoDistanceService.isValidLocation(location)) {
      throw new BadRequestError(ERROR_MESSAGES.INVALID_LOCATION);
    }

    const product = await this.productRepository.findById(productId);

    if (!product) {
      throw new NotFoundError(ERROR_MESSAGES.PRODUCT_NOT_FOUND);
    }

    const warehouse = await this.warehouseRepository.findById(product.warehouseId);

    if (!warehouse) {
      throw new NotFoundError(ERROR_MESSAGES.WAREHOUSE_NOT_FOUND);
    }

    return warehouse;
  }

  async getWarehouseById(warehouseId: string): Promise<Warehouse | null> {
    return this.warehouseRepository.findById(warehouseId);
  }

  async getAllActiveWarehouses(): Promise<Warehouse[]> {
    return this.warehouseRepository.findActive();
  }
}
