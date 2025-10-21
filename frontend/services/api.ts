import { PropertiesResponse, PropertyFilters } from '@/types';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export class PropertyAPI {
  static async getProperties(
    filters: PropertyFilters
  ): Promise<PropertiesResponse> {
    const params = new URLSearchParams();

    if (filters.searchText) params.append('searchText', filters.searchText);
    if (filters.minTemp !== undefined)
      params.append('minTemp', filters.minTemp.toString());
    if (filters.maxTemp !== undefined)
      params.append('maxTemp', filters.maxTemp.toString());
    if (filters.minHumidity !== undefined)
      params.append('minHumidity', filters.minHumidity.toString());
    if (filters.maxHumidity !== undefined)
      params.append('maxHumidity', filters.maxHumidity.toString());
    if (filters.weatherCondition)
      params.append('weatherCondition', filters.weatherCondition);

    const url = `${API_BASE_URL}/properties?${params.toString()}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }

    return response.json();
  }
}
