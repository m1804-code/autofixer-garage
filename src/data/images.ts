import type { ImageKey } from '../domain/types';

/**
 * Local, bundled imagery. Keeping the mapping in one place means the JSON data
 * never has to know about Metro's static `require` rules.
 */
export const insightImages: Record<ImageKey, number> = {
  workshop: require('../../assets/images/insight-workshop.jpg'),
  oil: require('../../assets/images/insight-oil.jpg'),
  winter: require('../../assets/images/insight-winter.jpg'),
  road: require('../../assets/images/insight-road.jpg'),
  engine: require('../../assets/images/insight-engine.jpg'),
};
