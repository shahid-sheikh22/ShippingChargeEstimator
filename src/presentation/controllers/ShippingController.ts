import { Request, Response, NextFunction } from 'express';
import { ShippingService } from '../../application/services/ShippingService';
import { WarehouseService } from '../../application/services/WarehouseService';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { ISellerRepository } from '../../domain/interfaces/ISellerRepository';
import { CacheService } from '../../infrastructure/cache/CacheService';
import { DeliverySpeed } from '../../types/common.types';
import { NotFoundError, BadRequestError } from '../middlewares/AppError';
import { ERROR_MESSAGES } from '../../config/constants';

export class ShippingController {
  constructor(
    private shippingService: ShippingService,
    private warehouseService: WarehouseService,
    private sellerRepository: ISellerRepository,
    private productRepository: IProductRepository,
    private cacheService: CacheService
  ) {}

  getShippingCharge = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    const { warehouseId, customerId, deliverySpeed } = req.query;

    if (!warehouseId || !customerId || !deliverySpeed) {
      throw new BadRequestError(ERROR_MESSAGES.MISSING_PARAMETERS);
    }

    const defaultWeight = 1;

    const cacheKey = this.cacheService.generateShippingCacheKey(
      warehouseId as string,
      customerId as string,
      deliverySpeed as string,
      defaultWeight
    );

    const cachedResult = this.cacheService.get(cacheKey);
    if (cachedResult) {
      res.json({
        success: true,
        data: {
          ...cachedResult,
          fromCache: true
        }
      });
      return;
    }

    const shippingCalculation = await this.shippingService.calculateShippingCharge(
      warehouseId as string,
      customerId as string,
      deliverySpeed as DeliverySpeed,
      defaultWeight
    );

    this.cacheService.set(cacheKey, shippingCalculation);

    res.json({
      success: true,
      data: {
        ...shippingCalculation,
        fromCache: false
      }
    });
  };

  calculateCombinedShipping = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    const { sellerId, customerId, deliverySpeed, productId } = req.body;

    if (!sellerId || !customerId || !deliverySpeed) {
      throw new BadRequestError(ERROR_MESSAGES.MISSING_PARAMETERS);
    }

    const seller = await this.sellerRepository.findById(sellerId);
    if (!seller) {
      throw new NotFoundError(ERROR_MESSAGES.SELLER_NOT_FOUND);
    }

    let productWeight = 1;
    let nearestWarehouse;

    if (productId) {
      const product = await this.productRepository.findById(productId);
      if (!product) {
        throw new NotFoundError(ERROR_MESSAGES.PRODUCT_NOT_FOUND);
      }
      productWeight = product.weight;

      nearestWarehouse = await this.warehouseService.findNearestWarehouseForProduct(
        productId,
        seller.location
      );
    } else {
      nearestWarehouse = await this.warehouseService.findNearestWarehouse(
        seller.location
      );
    }

    if (!nearestWarehouse) {
      throw new NotFoundError(ERROR_MESSAGES.NO_ACTIVE_WAREHOUSES);
    }

    const shippingCalculation = await this.shippingService.calculateShippingCharge(
      nearestWarehouse.id,
      customerId,
      deliverySpeed as DeliverySpeed,
      productWeight
    );

    res.json({
      success: true,
      data: {
        shippingCharge: shippingCalculation.totalShippingCharge,
        shippingDetails: shippingCalculation,
        nearestWarehouse: {
          id: nearestWarehouse.id,
          name: nearestWarehouse.name,
          code: nearestWarehouse.code,
          location: nearestWarehouse.location,
          city: nearestWarehouse.city,
          state: nearestWarehouse.state
        }
      }
    });
  };
}
