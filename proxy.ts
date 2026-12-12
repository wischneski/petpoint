import { NextResponse, type NextRequest } from 'next/server';
import { homeDiscoveryLinks, homeMarkdown, markdownContentType, prefersMarkdown } from '@/lib/home-markdown';

export function proxy(request: NextRequest) {
  // Some CDNs ignore Vary: Accept. Keep the negotiation at the origin.
  const headers = {
    Vary: 'Accept, Sec-Fetch-Mode',
    Link: homeDiscoveryLinks,
    'Cache-Control': 'private, no-store',
  };

  if (
    (request.method === 'GET' || request.method === 'HEAD')
    && request.headers.get('sec-fetch-mode') !== 'navigate'
    && !request.headers.has('rsc')
    && prefersMarkdown(request.headers.get('accept') ?? '')
  ) {
    return new NextResponse(request.method === 'HEAD' ? null : homeMarkdown, {
      headers: {
        ...headers,
        'Content-Type': markdownContentType,
        'Content-Language': 'pt-BR',
        'Content-Location': '/index.md',
      },
    });
  }

  return NextResponse.next({ headers });
}

export const config = { matcher: '/' };
