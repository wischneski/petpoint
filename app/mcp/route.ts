import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { siteOrigin } from '@/lib/petpoint-info';
import { mcpCapabilities, mcpServerInfo } from '@/lib/petpoint-mcp';
import { petPointTools } from '@/lib/petpoint-tools';

export async function POST(request: Request) {
  const server = new Server(mcpServerInfo, { capabilities: mcpCapabilities });

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: petPointTools.map(({ name, description, inputSchema, annotations }) => ({
      name, description, inputSchema, annotations,
    })),
  }));

  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    const tool = petPointTools.find(({ name }) => name === params.name);
    if (!tool) {
      return { isError: true, content: [{ type: 'text', text: 'Ferramenta não encontrada.' }] };
    }

    try {
      const result = tool.execute(params.arguments ?? {});
      return { structuredContent: result, content: [{ type: 'text', text: JSON.stringify(result) }] };
    } catch (error) {
      const text = error instanceof Error ? error.message : 'Não foi possível consultar o serviço.';
      return { isError: true, content: [{ type: 'text', text }] };
    }
  });

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
    enableDnsRebindingProtection: true,
    allowedOrigins: [siteOrigin, 'https://meupetpoint.com.br'],
  });

  await server.connect(transport);
  try {
    const response = await transport.handleRequest(request);
    response.headers.set('Cache-Control', 'no-store');
    return response;
  } finally {
    await server.close();
  }
}

export function GET() {
  return new Response(null, { status: 405, headers: { Allow: 'POST' } });
}

export const DELETE = GET;
