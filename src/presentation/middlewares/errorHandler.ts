import { Request, Response, NextFunction } from 'express';
import { AppError } from './AppError';
import { ERROR_MESSAGES } from '../../config/constants';

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        statusCode: err.statusCode
      }
    });
    return;
  }

  console.error('Unexpected Error:', err);

  res.status(500).json({
    success: false,
    error: {
      message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      statusCode: 500
    }
  });
};
