import axios from 'axios';
import NodeCache from 'node-cache';
import { BomObservation, BomObservationResponse } from '../types/bom.types';
import { logger } from '../utils/logger';

// Cache for 10 minutes to avoid spamming the BOM API
const CACHE_TTL_SECONDS = 600;

// The product ID for Capital City Observations
const OBSERVATION_PRODUCT_ID = 'IDV60901';

/**
 * Service class to interact with the Australian Bureau of Meteorology (BOM) APIs.
 */
export class BomService {
  private cache: NodeCache;

  constructor() {
    this.cache = new NodeCache({ stdTTL: CACHE_TTL_SECONDS });
  }

  /**
   * Fetches the current weather observation for a given BOM station ID.
   * The result is cached for 10 minutes.
   * @param stationId The BOM station ID (e.g., '95936' for Melbourne Olympic Park).
   * @returns The latest weather observation object, or null if an error occurs.
   */
  public async getCurrentObservation(stationId: string): Promise<BomObservation | null> {
    const cacheKey = `observation_${stationId}`;
    const cachedData = this.cache.get<BomObservation>(cacheKey);

    if (cachedData) {
      logger.info(`[Cache] HIT: ${cacheKey}`);
      return cachedData;
    }

    logger.info(`[Cache] MISS: ${cacheKey}. Fetching from BOM source.`);

    const url = `http://www.bom.gov.au/fwo/${OBSERVATION_PRODUCT_ID}/${OBSERVATION_PRODUCT_ID}.${stationId}.json`;

    try {
      const response = await axios.get<BomObservationResponse>(url);
      
      // The first item in the data array is the latest observation
      const latestObservation = response.data.observations.data[0];

      if (latestObservation) {
        this.cache.set(cacheKey, latestObservation);
        return latestObservation;
      }

      return null;
    } catch (error) {
      logger.error(`Failed to fetch weather observation for station ${stationId}. URL: ${url}`, error);
      return null;
    }
  }
}
