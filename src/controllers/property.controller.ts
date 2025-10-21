import { Request, Response, NextFunction } from 'express';
import { PropertyService } from '../services/property.service';
import { PropertySearchFilters } from '../types/property.types';
import { asyncHandler } from '../utils/asyncHandler';
import { logger } from '../utils/logger';

export class PropertyController {
  /**
   * Get properties with optional filters
   * GET /api/properties
   */
  static getProperties = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const filters: PropertySearchFilters = {
        searchText: req.query.searchText as string | undefined,
        minTemp: req.query.minTemp
          ? parseFloat(req.query.minTemp as string)
          : undefined,
        maxTemp: req.query.maxTemp
          ? parseFloat(req.query.maxTemp as string)
          : undefined,
        minHumidity: req.query.minHumidity
          ? parseFloat(req.query.minHumidity as string)
          : undefined,
        maxHumidity: req.query.maxHumidity
          ? parseFloat(req.query.maxHumidity as string)
          : undefined,
        weatherCondition: req.query.weatherCondition as string | undefined,
      };

      logger.info('Property search request', { filters });

      const result = await PropertyService.getProperties(filters);

      return res.status(200).json({
        success: true,
        data: result,
      });
    }
  );

  /**
   * Health check endpoint
   * GET /api/health
   */
  static healthCheck = asyncHandler(async (req: Request, res: Response) => {
    return res.status(200).json({
      success: true,
      message: 'Warden Weather API is running',
      timestamp: new Date().toISOString(),
    });
  });
}
