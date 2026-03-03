import { Router } from 'express';
import { ShippingController } from '../controllers/ShippingController';
import { asyncHandler } from '../middlewares/asyncHandler';

export const createShippingRoutes = (shippingController: ShippingController): Router => {
  const router = Router();

  router.get('/', asyncHandler(shippingController.getShippingCharge));
  router.post('/calculate', asyncHandler(shippingController.calculateCombinedShipping));

  return router;
};
