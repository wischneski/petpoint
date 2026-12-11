import { homeMarkdown, markdownContentType } from '@/lib/home-markdown';
import { siteOrigin } from '@/lib/petpoint-info';

export const dynamic = 'force-static';

export function GET() {
  return new Response(homeMarkdown, {
    headers: {
      'Content-Type': markdownContentType,
      'Content-Language': 'pt-BR',
      Link: `<${siteOrigin}/>; rel="canonical"`,
    },
  });
}
