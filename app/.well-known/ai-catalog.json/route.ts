import { mcpCardMediaType, mcpCardUrl } from '@/lib/petpoint-mcp';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    specVersion: '1.0',
    entries: [{
      identifier: 'urn:air:meupetpoint.com.br:mcp:petpoint',
      type: mcpCardMediaType,
      url: mcpCardUrl,
    }],
  }, { headers: {
    'Content-Type': 'application/ai-catalog+json',
    'Access-Control-Allow-Origin': '*',
  } });
}
