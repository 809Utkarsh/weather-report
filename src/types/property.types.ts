export interface PropertyWithWeather {
  id: string;
  name: string;
  city: string | null; // Changed from string to string | null
  state: string | null; // Changed from string to string | null
  latitude: number;
  longitude: number;
  address: string | null; // Make sure this is also nullable
  zipCode: string | null; // Make sure this is also nullable
  weather: {
    temperature: number;
    humidity: number;
    weatherCode: number;
    condition: string | null;
  } | null;
}

export interface PropertyResponse {
  properties: PropertyWithWeather[];
  count: number;
  filters?: PropertySearchFilters;
}

export interface PropertySearchFilters {
  searchText?: string;
  minTemp?: number;
  maxTemp?: number;
  minHumidity?: number;
  maxHumidity?: number;
  weatherCondition?: string;
}
