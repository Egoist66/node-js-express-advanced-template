import type { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ApiError, logger } from '../utils';
import { config } from '../config';

interface ErrorResponseBody {
  success: false;
  error: {
    message: string;
    stack?: string;
    details?: unknown;
  };
}

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof ApiError) {
    logger.error(`ApiError: ${err.message}`, {
      statusCode: err.statusCode,
      stack: err.stack,
      details: err.details,
    });

    const response: ErrorResponseBody = {
      success: false,
      error: {
        message: err.message,
      },
    };

    if (config.env === 'development') {
      response.error.stack = err.stack;
    }
    if (err.details) {
      response.error.details = err.details;
    }

    res.status(err.statusCode).json(response);
    return;
  }

  logger.error(`Unhandled Error: ${err.message}`, {
    stack: err.stack,
  });

  const response: ErrorResponseBody = {
    success: false,
    error: {
      message: config.env === 'production' ? 'Internal server error' : err.message,
    },
  };

  if (config.env === 'development') {
    response.error.stack = err.stack;
  }

  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(response);
};
