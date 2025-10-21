'use client';

import { useState, useEffect, useCallback } from 'react';
import SearchBar from '@/components/searchBar';
import WeatherFilters from '@/components/WeatherFilters';
import PropertyGrid from '@/components/PropertyGrid';
import { Property, WeatherCondition, PropertyFilters } from '@/types';
import { PropertyAPI } from '@/services/api';

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  const [searchText, setSearchText] = useState('');
  const [minTemp, setMinTemp] = useState(-20);
  const [maxTemp, setMaxTemp] = useState(50);
  const [minHumidity, setMinHumidity] = useState(0);
  const [maxHumidity, setMaxHumidity] = useState(100);
  const [weatherCondition, setWeatherCondition] = useState<
    WeatherCondition | ''
  >('');

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const filters: PropertyFilters = {
        searchText: searchText || undefined,
        minTemp: minTemp !== -20 ? minTemp : undefined,
        maxTemp: maxTemp !== 50 ? maxTemp : undefined,
        minHumidity: minHumidity !== 0 ? minHumidity : undefined,
        maxHumidity: maxHumidity !== 100 ? maxHumidity : undefined,
        weatherCondition: weatherCondition || undefined,
      };

      const response = await PropertyAPI.getProperties(filters);
      setProperties(response.data.properties);
      setCount(response.data.count);
    } catch (err) {
      setError('Failed to fetch properties');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [
    searchText,
    minTemp,
    maxTemp,
    minHumidity,
    maxHumidity,
    weatherCondition,
  ]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleFiltersChange = (filters: {
    minTemp: number;
    maxTemp: number;
    minHumidity: number;
    maxHumidity: number;
    weatherCondition: WeatherCondition | '';
  }) => {
    setMinTemp(filters.minTemp);
    setMaxTemp(filters.maxTemp);
    setMinHumidity(filters.minHumidity);
    setMaxHumidity(filters.maxHumidity);
    setWeatherCondition(filters.weatherCondition);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Weather to Stay or Not
          </h1>
          <p className="text-gray-600 mt-1">
            Find properties with perfect weather
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <SearchBar onSearch={setSearchText} initialValue={searchText} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <WeatherFilters
              minTemp={minTemp}
              maxTemp={maxTemp}
              minHumidity={minHumidity}
              maxHumidity={maxHumidity}
              weatherCondition={weatherCondition}
              onFiltersChange={handleFiltersChange}
            />
          </div>

          <div className="lg:col-span-3">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <div className="mb-4">
              <p className="text-gray-600">
                {loading ? 'Loading...' : `Found ${count} properties`}
              </p>
            </div>

            <PropertyGrid properties={properties} loading={loading} />
          </div>
        </div>
      </main>
    </div>
  );
}
