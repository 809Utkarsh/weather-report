import { WeatherData, WeatherFilters } from '../types/weather.types';
import { WEATHER_CODE_MAP, WeatherCondition } from '../config/constants';
import { config } from '../config';
import { CacheService } from '../utils/cache';
import { logger } from '../utils/logger';

export class WeatherService {
  /**
   * Fetch weather data from Open-Meteo API
   */
  static async fetchWeather(
    latitude: number,
    longitude: number
  ): Promise<WeatherData | null> {
    const cacheKey = `weather:${latitude},${longitude}`;

    // Check cache first
    const cached = CacheService.get<WeatherData>(cacheKey);
    if (cached) {
      logger.debug(`Weather cache hit for ${cacheKey}`);
      return cached;
    }

    try {
      const url = `${config.weatherApi.baseUrl}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;

      logger.debug(`Fetching weather from API: ${url}`);

      const response = await fetch(url);

      if (!response.ok) {
        logger.error(
          `Weather API error for ${latitude},${longitude}: ${response.statusText}`
        );
        return null;
      }

      const data = await response.json();

      const weatherData: WeatherData = {
        temperature: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        weatherCode: data.current.weather_code,
      };

      // Cache the result
      CacheService.set(
        cacheKey,
        weatherData,
        config.weatherApi.cacheDuration / 1000
      );

      return weatherData;
    } catch (error) {
      logger.error(
        `Failed to fetch weather for ${latitude},${longitude}:`,
        error
      );
      return null;
    }
  }

  /**
   * Fetch weather for multiple properties in parallel
   */
  static async fetchWeatherForProperties(
    properties: Array<{ id: string; latitude: number; longitude: number }>
  ): Promise<Map<string, WeatherData>> {
    const weatherMap = new Map<string, WeatherData>();

    const weatherPromises = properties.map(async (property) => {
      const weather = await this.fetchWeather(
        property.latitude,
        property.longitude
      );
      if (weather) {
        weatherMap.set(property.id, weather);
      }
    });

    await Promise.allSettled(weatherPromises);

    logger.info(
      `Fetched weather for ${weatherMap.size}/${properties.length} properties`
    );

    return weatherMap;
  }

  /**
   * Get weather condition from weather code
   */
  static getWeatherCondition(weatherCode: number): string | null {
    for (const [condition, codes] of Object.entries(WEATHER_CODE_MAP)) {
      if (codes.includes(weatherCode)) {
        return condition;
      }
    }
    return null;
  }

  /**
   * Check if weather code matches condition filter
   */
  static matchesCondition(weatherCode: number, condition: string): boolean {
    const codes = WEATHER_CODE_MAP[condition as keyof typeof WEATHER_CODE_MAP];
    return codes ? codes.includes(weatherCode) : false;
  }

  /**
   * Filter properties by weather criteria
   */
  static filterByWeather(
    weatherMap: Map<string, WeatherData>,
    propertyIds: string[],
    filters: WeatherFilters
  ): string[] {
    return propertyIds.filter((id) => {
      const weather = weatherMap.get(id);
      if (!weather) return false;

      // Temperature filter
      if (
        filters.minTemp !== undefined &&
        weather.temperature < filters.minTemp
      ) {
        return false;
      }
      if (
        filters.maxTemp !== undefined &&
        weather.temperature > filters.maxTemp
      ) {
        return false;
      }

      // Humidity filter
      if (
        filters.minHumidity !== undefined &&
        weather.humidity < filters.minHumidity
      ) {
        return false;
      }
      if (
        filters.maxHumidity !== undefined &&
        weather.humidity > filters.maxHumidity
      ) {
        return false;
      }

      // Weather condition filter
      if (filters.weatherCondition) {
        if (
          !this.matchesCondition(weather.weatherCode, filters.weatherCondition)
        ) {
          return false;
        }
      }

      return true;
    });
  }
}
