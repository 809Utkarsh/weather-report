import NodeCache from 'node-cache';
import { config } from '../config';

const cache = new NodeCache({
  stdTTL: config.weatherApi.cacheDuration / 1000, // Convert to seconds
  checkperiod: 120,
});

export class CacheService {
  static set(key: string, value: any, ttl?: number): boolean {
    return cache.set(key, value, ttl ?? 0);
  }

  static get<T>(key: string): T | undefined {
    return cache.get<T>(key);
  }

  static del(key: string): number {
    return cache.del(key);
  }

  static flush(): void {
    cache.flushAll();
  }

  static getStats() {
    return cache.getStats();
  }
}
