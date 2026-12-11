import { mcpCardOptions, mcpCardResponse } from '@/lib/petpoint-mcp';

export function GET(request: Request) {
  return mcpCardResponse(request, true);
}

export const HEAD = GET;
export const OPTIONS = mcpCardOptions;
