import { Tool, ToolInput, ToolOutput } from '@modelcontextprotocol/sdk';
import { z } from 'zod';
import { BomService } from '../services/bom.service';

const GetCurrentWeatherInputSchema = z.object({
  location_id: z.string().describe("The BOM station ID for the location (e.g., '95936' for Melbourne)."),
});

async function getCurrentWeatherHandler(input: ToolInput<typeof GetCurrentWeatherInputSchema>): Promise<ToolOutput> {
  const { location_id } = input;
  const bomService = new BomService();
  const observation = await bomService.getCurrentObservation(location_id);

  if (!observation) {
    return {
      error: {
        message: `Could not retrieve weather for location ID ${location_id}. The ID might be invalid or the BOM service may be down.`,
      },
    };
  }

  return {
    json: observation,
  };
}

export const getCurrentWeatherTool: Tool = {
  name: 'get_current_weather',
  description: 'Gets the current weather conditions for a specific Australian location using its BOM station ID.',
  inputSchema: GetCurrentWeatherInputSchema,
  handler: getCurrentWeatherHandler,
};
