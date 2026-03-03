import { Request, Response, NextFunction } from 'express';
import { WarehouseService } from '../../application/services/WarehouseService';
import { ISellerRepository } from '../../domain/interfaces/ISellerRepository';
import { IProductRepository } from '../../domain/interfaces/IProductRepository';
import { CacheService } from '../../infrastructure/cache/CacheService';
import { NotFoundError, BadRequestError } from '../middlewares/AppError';
import { ERROR_MESSAGES } from '../../config/constants';

export class WarehouseController {
  constructor(
    private warehouseService: WarehouseService,
    private sellerRepository: ISellerRepository,
    private productRepository: IProductRepository,
    private cacheService: CacheService
  ) {}

  getNearestWarehouse = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    const { sellerId, productId } = req.query;

    if (!sellerId || !productId) {
      throw new BadRequestError(ERROR_MESSAGES.MISSING_PARAMETERS);
    }

    const seller = await this.sellerRepository.findById(sellerId as string);
    if (!seller) {
      throw new NotFoundError(ERROR_MESSAGES.SELLER_NOT_FOUND);
    }

    const product = await this.productRepository.findById(productId as string);
    if (!product) {
      throw new NotFoundError(ERROR_MESSAGES.PRODUCT_NOT_FOUND);
    }

    const cacheKey = this.cacheService.generateWarehouseCacheKey(seller.location);
    const cachedWarehouse = this.cacheService.get(cacheKey);

    if (cachedWarehouse) {
      res.json({
        success: true,
        data: {
          warehouse: cachedWarehouse,
          fromCache: true
        }
      });
      return;
    }

    const nearestWarehouse = await this.warehouseService.findNearestWarehouseForProduct(
      productId as string,
      seller.location
    );

    if (!nearestWarehouse) {
      throw new NotFoundError(ERROR_MESSAGES.NO_ACTIVE_WAREHOUSES);
    }

    this.cacheService.set(cacheKey, nearestWarehouse);

    res.json({
      success: true,
      data: {
        warehouse: nearestWarehouse,
        fromCache: false
      }
    });
  };
}
