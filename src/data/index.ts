import garageJson from './garage.json';
import insightsJson from './insights.json';
import type { GarageData, InsightsData } from '../domain/types';

/**
 * Sample data lives in JSON files next to this module. In a real app this is
 * where the local cache / API adapter would hydrate the same domain types.
 */
export const garageData = garageJson as GarageData;
export const insightsData = insightsJson as InsightsData;
