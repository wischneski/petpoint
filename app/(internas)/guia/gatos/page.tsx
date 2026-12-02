import { catImage } from '@/lib/site-images';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/features/guia/lib/mdx';
import { GuideList } from '@/features/guia/components/GuideList';
import { GuideSectionTabs } from '@/features/guia/components/GuideSectionTabs';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.meupetpoint.com.br'),
  title: 'Guia para Tutores de Gatos | PetPoint',
  description:
    'Artigos sobre saúde, comportamento e cuidados específicos para gatos, escritos pela equipe da PetPoint em Morro da Fumaça/SC.',
  alternates: { canonical: 'https://www.meupetpoint.com.br/guia/gatos' },
  openGraph: {
    title: 'Guia para Tutores de Gatos | PetPoint',
    description: 'Conteúdo especializado sobre saúde e bem-estar felino.',
    url: 'https://www.meupetpoint.com.br/guia/gatos',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'PetPoint',
    images: [catImage],
  },
  twitter: {
    card: 'summary_large_image',
    images: [catImage],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.meupetpoint.com.br/' },
    { '@type': 'ListItem', position: 2, name: 'Guia do Tutor', item: 'https://www.meupetpoint.com.br/guia' },
    { '@type': 'ListItem', position: 3, name: 'Gatos', item: 'https://www.meupetpoint.com.br/guia/gatos' },
  ],
};

export default function GuideGatosPage() {
  const posts = getAllPosts({ tag: 'gatos' });

  return (
    <main className="min-h-screen bg-brand-silver">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <header className="relative overflow-hidden bg-brand-900 pb-20 pt-14 text-white lg:pt-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-900/30 via-transparent to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/guia" className="hover:text-white transition-colors">Guia do Tutor</Link>
            <span>/</span>
            <span className="text-white/70">Gatos</span>
          </nav>
          <span className="text-accent-400 font-bold tracking-widest uppercase text-xs mb-4 block">
            Guia do Tutor PetPoint
          </span>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight mb-4">
            Tudo para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-500">
              o seu gato
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Artigos sobre saúde, comportamento e cuidados específicos para gatos, escritos pela equipe da PetPoint.
          </p>
        </div>
      </header>

      <GuideSectionTabs active="gatos" />

      <section className="container mx-auto px-6 py-20">
        {posts.length === 0 ? (
          <p className="text-brand-gray text-center py-20">Nenhum artigo publicado ainda para gatos.</p>
        ) : (
          <GuideList posts={posts} currentPage={1} totalPages={1} />
        )}
      </section>
    </main>
  );
}
