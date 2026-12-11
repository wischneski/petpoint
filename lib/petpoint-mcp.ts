import { createHash } from 'node:crypto';
import { SUPPORTED_PROTOCOL_VERSIONS } from '@modelcontextprotocol/sdk/types.js';
import { siteOrigin } from '@/lib/petpoint-info';

export const mcpServerInfo = {
  name: 'br.com.meupetpoint/petpoint',
  title: 'PetPoint',
  version: '1.0.0',
  description: 'Informações públicas sobre os serviços, horários e canais de atendimento da PetPoint.',
  websiteUrl: siteOrigin,
};

export const mcpCapabilities = { tools: { listChanged: false } };
export const mcpCardMediaType = 'application/mcp-server-card+json';
export const mcpCardUrl = `${siteOrigin}/mcp/server-card`;

const serverCard = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  ...mcpServerInfo,
  remotes: [{
    type: 'streamable-http',
    url: `${siteOrigin}/mcp`,
    supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS.filter((version) => version >= '2025-03-26'),
  }],
};

const cardBody = JSON.stringify(serverCard);
const wellKnownCardBody = JSON.stringify({ ...serverCard, capabilities: mcpCapabilities });
const cardEtag = (body: string) => `"${createHash('sha256').update(body).digest('base64url')}"`;
const etags = { canonical: cardEtag(cardBody), wellKnown: cardEtag(wellKnownCardBody) };

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match',
  'Access-Control-Expose-Headers': 'ETag',
};

export function mcpCardResponse(request: Request, wellKnown = false) {
  const etag = etags[wellKnown ? 'wellKnown' : 'canonical'];
  const headers = {
    ...corsHeaders,
    'Cache-Control': 'public, max-age=3600',
    'Content-Type': wellKnown ? 'application/json' : mcpCardMediaType,
    ETag: etag,
  };
  const validators = request.headers.get('if-none-match')?.split(',').map((item) => item.trim().replace(/^W\//, ''));
  if (validators?.some((value) => value === etag || value === '*')) return new Response(null, { status: 304, headers });

  const body = wellKnown ? wellKnownCardBody : cardBody;
  return new Response(request.method === 'HEAD' ? null : body, { headers });
}

export function mcpCardOptions() {
  return new Response(null, { status: 204, headers: corsHeaders });
}
