export enum WeatherCondition {
  Clear = 'Clear',
  Cloudy = 'Cloudy',
  Drizzle = 'Drizzle',
  Rainy = 'Rainy',
  Snow = 'Snow',
}

export interface Weather {
  temperature: number;
  humidity: number;
  weatherCode: number;
  condition: WeatherCondition | null;
}

export interface Property {
  id: string;
  name: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  address: string | null;
  zipCode: string | null;
  weather: Weather | null;
}

export interface PropertyFilters {
  searchText?: string;
  minTemp?: number;
  maxTemp?: number;
  minHumidity?: number;
  maxHumidity?: number;
  weatherCondition?: WeatherCondition;
}

export interface PropertiesResponse {
  success: boolean;
  data: {
    properties: Property[];
    count: number;
    filters?: PropertyFilters;
  };
}
