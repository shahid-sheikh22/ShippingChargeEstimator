import { Router } from 'express';
import { WarehouseController } from '../controllers/WarehouseController';
import { asyncHandler } from '../middlewares/asyncHandler';

export const createWarehouseRoutes = (warehouseController: WarehouseController): Router => {
  const router = Router();

  router.get('/nearest', asyncHandler(warehouseController.getNearestWarehouse));

  return router;
};
