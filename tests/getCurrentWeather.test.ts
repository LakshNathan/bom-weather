import { getCurrentWeatherTool } from '../src/tools/getCurrentWeather';
import { BomService } from '../src/services/bom.service';
import { BomObservation } from '../src/types/bom.types';

// Mock the BomService to avoid actual API calls during tests
jest.mock('../src/services/bom.service');

const MockedBomService = BomService as jest.MockedClass<typeof BomService>;

describe('get_current_weather tool', () => {
  beforeEach(() => {
    // Clear all instances and calls to constructor and all methods:
    MockedBomService.mockClear();
  });

  it('should return weather data for a valid location_id', async () => {
    const mockObservation: Partial<BomObservation> = {
      air_temp: 15.0,
      apparent_t: 12.5,
      rel_hum: 75,
      wind_dir: 'NNE',
      wind_spd_kmh: 10,
    };

    // Configure the mock service to return our mock data
    MockedBomService.prototype.getCurrentObservation.mockResolvedValue(mockObservation as BomObservation);

    const handler = getCurrentWeatherTool.handler;
    const input = { location_id: '95936' };

    // @ts-ignore - We are passing a simplified input for testing
    const result = await handler(input);

    expect(result.json).toBeDefined();
    expect(result.json).toEqual(mockObservation);
    expect(MockedBomService.prototype.getCurrentObservation).toHaveBeenCalledWith('95936');
  });

  it('should return an error for an invalid location_id', async () => {
    // Configure the mock service to return null, simulating a failed API call
    MockedBomService.prototype.getCurrentObservation.mockResolvedValue(null);

    const handler = getCurrentWeatherTool.handler;
    const input = { location_id: 'invalid_id' };

    // @ts-ignore
    const result = await handler(input);

    expect(result.error).toBeDefined();
    expect(result.error?.message).toContain('Could not retrieve weather for location ID invalid_id');
    expect(MockedBomService.prototype.getCurrentObservation).toHaveBeenCalledWith('invalid_id');
  });
});
