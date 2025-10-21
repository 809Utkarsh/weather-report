'use client';

import { WeatherCondition } from '@/types';

interface WeatherFiltersProps {
  minTemp: number;
  maxTemp: number;
  minHumidity: number;
  maxHumidity: number;
  weatherCondition: WeatherCondition | '';
  onFiltersChange: (filters: {
    minTemp: number;
    maxTemp: number;
    minHumidity: number;
    maxHumidity: number;
    weatherCondition: WeatherCondition | '';
  }) => void;
}

export default function WeatherFilters({
  minTemp,
  maxTemp,
  minHumidity,
  maxHumidity,
  weatherCondition,
  onFiltersChange,
}: WeatherFiltersProps) {
  const handleChange = (field: string, value: number | string) => {
    onFiltersChange({
      minTemp,
      maxTemp,
      minHumidity,
      maxHumidity,
      weatherCondition,
      [field]: value,
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">Weather Filters</h2>

      {/* Temperature Range */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Temperature (°C): {minTemp}°C - {maxTemp}°C
        </label>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs text-gray-600">Min</label>
            <input
              type="range"
              min="-20"
              max="50"
              value={minTemp}
              onChange={(e) => handleChange('minTemp', Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-gray-600">Max</label>
            <input
              type="range"
              min="-20"
              max="50"
              value={maxTemp}
              onChange={(e) => handleChange('maxTemp', Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Humidity Range */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Humidity (%): {minHumidity}% - {maxHumidity}%
        </label>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs text-gray-600">Min</label>
            <input
              type="range"
              min="0"
              max="100"
              value={minHumidity}
              onChange={(e) =>
                handleChange('minHumidity', Number(e.target.value))
              }
              className="w-full"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-gray-600">Max</label>
            <input
              type="range"
              min="0"
              max="100"
              value={maxHumidity}
              onChange={(e) =>
                handleChange('maxHumidity', Number(e.target.value))
              }
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Weather Condition */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Weather Condition
        </label>
        <select
          value={weatherCondition}
          onChange={(e) => handleChange('weatherCondition', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Conditions</option>
          <option value={WeatherCondition.Clear}>☀️ Clear (0)</option>
          <option value={WeatherCondition.Cloudy}>☁️ Cloudy (1-3)</option>
          <option value={WeatherCondition.Drizzle}>🌦️ Drizzle (51-57)</option>
          <option value={WeatherCondition.Rainy}>
            🌧️ Rainy (61-67, 80-82)
          </option>
          <option value={WeatherCondition.Snow}>❄️ Snow (71-77, 85-86)</option>
        </select>
      </div>

      {/* Reset Button */}
      <button
        onClick={() =>
          onFiltersChange({
            minTemp: -20,
            maxTemp: 50,
            minHumidity: 0,
            maxHumidity: 100,
            weatherCondition: '',
          })
        }
        className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}
