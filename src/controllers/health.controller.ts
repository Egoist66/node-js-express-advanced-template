import type { Request, Response } from 'express';
import { HealthService } from '../services';
import { ApiResponse, catchAsync } from '../utils';

export class HealthController {
  static getHealth = catchAsync(async (_req: Request, res: Response) => {
    const health = HealthService.getHealth();
    return ApiResponse.success(res, health, 'Service is healthy');
  });

  static getPing = catchAsync(async (_req: Request, res: Response) => {
    return ApiResponse.success(res, { pong: true }, 'pong');
  });
}

