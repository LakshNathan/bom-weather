/* eslint-disable camelcase */

// Type definitions for the Bureau of Meteorology (BOM) API responses.

/**
 * Represents a single weather observation data point from the BOM API.
 */
export interface BomObservation {
  sort_order: number;
  wmo: number;
  name: string;
  history_product: string;
  local_date_time: string;
  local_date_time_full: string;
  aifstime_utc: string;
  lat: number;
  lon: number;
  apparent_t: number;
  cloud: string;
  cloud_base_m: number | null;
  cloud_oktas: number | null;
  cloud_type_id: number | null;
  cloud_type: string;
  delta_t: number;
  gust_kmh: number;
  gust_kt: number;
  air_temp: number;
  dewpt: number;
  press: number;
  press_qnh: number;
  press_msl: number;
  press_tend: string;
  rain_trace: string;
  rel_hum: number;
  sea_state: string;
  swell_dir_worded: string;
  swell_height: number | null;
  swell_period: number | null;
  vis_km: string;
  weather: string;
  wind_dir: string;
  wind_spd_kmh: number;
  wind_spd_kt: number;
}

/**
 * Represents the header information in a BOM API response.
 */
export interface BomHeader {
  refresh_message: string;
  ID: string;
  main_ID: string;
  name: string;
  state_time_zone: string;
  time_zone: string;
  product_name: string;
  state: string;
}

/**
 * Represents the overall structure of the BOM's current observation API response.
 */
export interface BomObservationResponse {
  observations: {
    header: BomHeader[];
    data: BomObservation[];
  };
}
