import { prisma } from '../database/prisma';
import {
  PropertySearchFilters,
  PropertyResponse,
  PropertyWithWeather,
} from '../types/property.types';
import { WeatherService } from './weather.service';
import { WEATHER_CONSTANTS } from '../config/constants';
import { logger } from '../utils/logger';
import { Prisma } from '@prisma/client';

export class PropertyService {
  /**
   * Build Prisma where clause for text search
   */
  static buildSearchWhere(
    searchText?: string
  ): Prisma.PropertyWhereInput | undefined {
    if (!searchText || searchText.trim().length === 0) {
      return undefined;
    }

    const query = searchText.trim();

    return {
      OR: [
        { name: { contains: query } },
        { city: { contains: query } },
        { state: { contains: query } },
      ],
    };
  }

  /**
   * Check if weather filters are applied
   */
  static hasWeatherFilters(filters: PropertySearchFilters): boolean {
    return !!(
      filters.minTemp !== undefined ||
      filters.maxTemp !== undefined ||
      filters.minHumidity !== undefined ||
      filters.maxHumidity !== undefined ||
      filters.weatherCondition
    );
  }

  /**
   * Get properties with optional weather filtering
   */
  static async getProperties(
    filters: PropertySearchFilters
  ): Promise<PropertyResponse> {
    const hasWeatherFilter = this.hasWeatherFilters(filters);

    logger.info('Fetching properties', { filters, hasWeatherFilter });

    // Fetch properties based on text search
    const properties = await prisma.property.findMany({
      take: hasWeatherFilter
        ? WEATHER_CONSTANTS.MAX_PROPERTY_FETCH
        : WEATHER_CONSTANTS.DEFAULT_PROPERTY_LIMIT,
      where: this.buildSearchWhere(filters.searchText),
      select: {
        id: true,
        name: true,
        city: true,
        state: true,
        lat: true, // Changed from latitude
        lng: true, // Changed from longitude
        // Remove address and zipCode if they don't exist in schema
      },
    });

    logger.info(`Found ${properties.length} properties from database`);

    // If no weather filters, return properties as is
    if (!hasWeatherFilter) {
      return {
        properties: properties
          .slice(0, WEATHER_CONSTANTS.DEFAULT_PROPERTY_LIMIT)
          .map((p) => ({
            ...p,
            id: p.id.toString(), // Convert to string
            latitude: p.lat ?? 0, // Map lat to latitude
            longitude: p.lng ?? 0, // Map lng to longitude
            address: null, // Add missing fields
            zipCode: null,
            weather: null,
          })),
        count: properties.length,
      };
    }

    // Map properties for weather service (needs latitude/longitude)
    const propertiesForWeather = properties
      .filter((p) => p.lat !== null && p.lng !== null)
      .map((p) => ({
        id: p.id.toString(),
        latitude: p.lat!,
        longitude: p.lng!,
      }));

    const weatherMap = await WeatherService.fetchWeatherForProperties(
      propertiesForWeather
    );

    // Filter properties by weather criteria
    const filteredIds = WeatherService.filterByWeather(
      weatherMap,
      propertiesForWeather.map((p) => p.id),
      {
        minTemp: filters.minTemp,
        maxTemp: filters.maxTemp,
        minHumidity: filters.minHumidity,
        maxHumidity: filters.maxHumidity,
        weatherCondition: filters.weatherCondition,
      }
    );

    logger.info(`${filteredIds.length} properties match weather filters`);

    // Build response with weather data
    const filteredProperties: PropertyWithWeather[] = properties
      .filter((p) => filteredIds.includes(p.id.toString()))
      .slice(0, WEATHER_CONSTANTS.DEFAULT_PROPERTY_LIMIT)
      .map((property) => {
        const weather = weatherMap.get(property.id.toString());
        return {
          id: property.id.toString(),
          name: property.name,
          city: property.city,
          state: property.state,
          latitude: property.lat ?? 0,
          longitude: property.lng ?? 0,
          address: null, // Add if you add to schema
          zipCode: null, // Add if you add to schema
          weather: weather
            ? {
                temperature: weather.temperature,
                humidity: weather.humidity,
                weatherCode: weather.weatherCode,
                condition: WeatherService.getWeatherCondition(
                  weather.weatherCode
                ),
              }
            : null,
        };
      });

    return {
      properties: filteredProperties,
      count: filteredIds.length,
      filters,
    };
  }
}
