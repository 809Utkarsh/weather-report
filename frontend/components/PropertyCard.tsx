'use client';

import { Property } from '@/types';
import { MapPin, Thermometer, Droplets, Cloud } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

const getWeatherIcon = (condition: string | null) => {
  const icons: Record<string, string> = {
    Clear: '☀️',
    Cloudy: '☁️',
    Drizzle: '🌦️',
    Rainy: '🌧️',
    Snow: '❄️',
  };
  return condition ? icons[condition] || '🌡️' : '🌡️';
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {property.name}
          </h3>
          <div className="flex items-center text-gray-600 text-sm mt-1">
            <MapPin className="h-4 w-4 mr-1" />
            <span>
              {property.city}, {property.state}
            </span>
          </div>
        </div>
        {property.weather && (
          <span className="text-3xl">
            {getWeatherIcon(property.weather.condition)}
          </span>
        )}
      </div>

      {property.address && (
        <p className="text-sm text-gray-500 mb-3">{property.address}</p>
      )}

      {property.weather ? (
        <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-red-500" />
            <div>
              <p className="text-xs text-gray-500">Temp</p>
              <p className="text-sm font-semibold">
                {property.weather.temperature}°C
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-blue-500" />
            <div>
              <p className="text-xs text-gray-500">Humidity</p>
              <p className="text-sm font-semibold">
                {property.weather.humidity}%
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Condition</p>
              <p className="text-sm font-semibold">
                {property.weather.condition || 'N/A'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-500">
          Weather data unavailable
        </div>
      )}
    </div>
  );
}
