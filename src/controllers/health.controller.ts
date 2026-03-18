import type { Request, Response } from 'express';
import { healthService } from '../services';
import { ApiResponse, catchAsync } from '../utils';

export class HealthController {
  getHealth = catchAsync(async (_req: Request, res: Response) => {
    const health = healthService.getHealth();
    return ApiResponse.success(res, health, 'Service is healthy');
  });

  getPing = catchAsync(async (_req: Request, res: Response) => {
    return ApiResponse.success(res, { pong: true }, 'pong');
  });
}

export const healthController = new HealthController();
