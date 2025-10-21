export const WEATHER_CONSTANTS = {
  TEMPERATURE_MIN: -20,
  TEMPERATURE_MAX: 50,
  HUMIDITY_MIN: 0,
  HUMIDITY_MAX: 100,
  DEFAULT_PROPERTY_LIMIT: 20,
  MAX_PROPERTY_FETCH: 100,
};

export const WEATHER_CODE_MAP = {
  Clear: [0],
  Cloudy: [1, 2, 3],
  Drizzle: [51, 52, 53, 55, 56, 57],
  Rainy: [61, 63, 65, 66, 67, 80, 81, 82],
  Snow: [71, 73, 75, 77, 85, 86],
};

export enum WeatherCondition {
  Clear = 'Clear',
  Cloudy = 'Cloudy',
  Drizzle = 'Drizzle',
  Rainy = 'Rainy',
  Snow = 'Snow',
}
