import { Request, Response, NextFunction } from 'express';
import { WEATHER_CONSTANTS } from '../config/constants';
import { AppError } from './errorHandler';

export const validatePropertyFilters = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { minTemp, maxTemp, minHumidity, maxHumidity } = req.query;

  if (minTemp !== undefined) {
    const temp = parseFloat(minTemp as string);
    if (
      isNaN(temp) ||
      temp < WEATHER_CONSTANTS.TEMPERATURE_MIN ||
      temp > WEATHER_CONSTANTS.TEMPERATURE_MAX
    ) {
      throw new AppError(
        `minTemp must be between ${WEATHER_CONSTANTS.TEMPERATURE_MIN} and ${WEATHER_CONSTANTS.TEMPERATURE_MAX}`,
        400
      );
    }
  }

  if (maxTemp !== undefined) {
    const temp = parseFloat(maxTemp as string);
    if (
      isNaN(temp) ||
      temp < WEATHER_CONSTANTS.TEMPERATURE_MIN ||
      temp > WEATHER_CONSTANTS.TEMPERATURE_MAX
    ) {
      throw new AppError(
        `maxTemp must be between ${WEATHER_CONSTANTS.TEMPERATURE_MIN} and ${WEATHER_CONSTANTS.TEMPERATURE_MAX}`,
        400
      );
    }
  }

  if (minHumidity !== undefined) {
    const humidity = parseFloat(minHumidity as string);
    if (
      isNaN(humidity) ||
      humidity < WEATHER_CONSTANTS.HUMIDITY_MIN ||
      humidity > WEATHER_CONSTANTS.HUMIDITY_MAX
    ) {
      throw new AppError(
        `minHumidity must be between ${WEATHER_CONSTANTS.HUMIDITY_MIN} and ${WEATHER_CONSTANTS.HUMIDITY_MAX}`,
        400
      );
    }
  }

  if (maxHumidity !== undefined) {
    const humidity = parseFloat(maxHumidity as string);
    if (
      isNaN(humidity) ||
      humidity < WEATHER_CONSTANTS.HUMIDITY_MIN ||
      humidity > WEATHER_CONSTANTS.HUMIDITY_MAX
    ) {
      throw new AppError(
        `maxHumidity must be between ${WEATHER_CONSTANTS.HUMIDITY_MIN} and ${WEATHER_CONSTANTS.HUMIDITY_MAX}`,
        400
      );
    }
  }

  next();
};
