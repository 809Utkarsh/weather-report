export interface WeatherData {
  temperature: number;
  humidity: number;
  weatherCode: number;
}

export interface WeatherWithCondition extends WeatherData {
  condition: string | null;
}

export interface WeatherCache {
  [key: string]: {
    data: WeatherData;
    timestamp: number;
  };
}

export interface WeatherFilters {
  minTemp?: number;
  maxTemp?: number;
  minHumidity?: number;
  maxHumidity?: number;
  weatherCondition?: string;
}
