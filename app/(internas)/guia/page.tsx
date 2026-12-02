import { sitePreviewImage } from '@/lib/site-images';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAllPosts } from '@/features/guia/lib/mdx';
import { GuideList } from '@/features/guia/components/GuideList';
import { GuideSectionTabs } from '@/features/guia/components/GuideSectionTabs';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.meupetpoint.com.br'),
  title: 'Guia do Tutor PetPoint | Saúde e Cuidados com Pets',
  description: 'Dicas, artigos e novidades sobre saúde, nutrição e bem-estar animal da equipe PetPoint.',
  alternates: { canonical: 'https://www.meupetpoint.com.br/guia' },
  openGraph: {
    title: 'Guia do Tutor PetPoint',
    description: 'Conteúdo especializado sobre saúde e bem-estar animal.',
    url: 'https://www.meupetpoint.com.br/guia',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'PetPoint',
    images: [sitePreviewImage],
  },
  twitter: {
    card: 'summary_large_image',
    images: [sitePreviewImage],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.meupetpoint.com.br/' },
    { '@type': 'ListItem', position: 2, name: 'Guia do Tutor', item: 'https://www.meupetpoint.com.br/guia' },
  ],
};

export default function GuidePage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-brand-silver">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <header className="relative overflow-hidden bg-brand-900 pb-20 pt-14 text-white lg:pt-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-900/30 via-transparent to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Guia do Tutor</span>
          </nav>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight mb-4">
            Guia do Tutor{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-500">
              PetPoint
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Artigos escritos pela equipe médica da PetPoint para ajudar você a cuidar melhor do seu companheiro.
          </p>
        </div>
      </header>

      <GuideSectionTabs active="todos" />

      {/* Content */}
      <section className="container mx-auto px-6 py-20">
        {posts.length === 0 ? (
          <p className="text-brand-gray text-center py-20">Nenhum artigo publicado ainda.</p>
        ) : (
          <GuideList posts={posts} currentPage={1} totalPages={1} />
        )}
      </section>

      {/* Back to home */}
      <div className="container mx-auto px-6 pb-20 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-brand-gray hover:text-brand-black text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para a página principal
        </Link>
      </div>
    </main>
  );
}
