import { MCPServer, StdioTransport, Tool } from '@modelcontextprotocol/sdk';
import { logger } from './utils/logger';
import { getCurrentWeatherTool } from './tools/getCurrentWeather';

async function main() {
  logger.info('Starting BOM Weather MCP Server...');

  // In the future, tools will be dynamically imported and added here.
  const tools: Tool[] = [getCurrentWeatherTool];

  const server = new MCPServer({
    tools,
    // Resources and prompts can be added here if needed.
  });

  const transport = new StdioTransport(server);

  try {
    await transport.start();
    logger.info('BOM Weather MCP Server started successfully.');
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();