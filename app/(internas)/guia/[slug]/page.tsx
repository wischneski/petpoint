import type { ComponentType } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { getAllPostSlugs, getPostBySlug } from '@/features/guia/lib/mdx';
import { getAuthorProfile } from '@/features/guia/lib/authors';
import { markdownToPlainText } from '@/features/guia/lib/plain-text';
import { clinicContact } from '@/features/services/contact';
import { sitePreviewImage } from '@/lib/site-images';
import { GuidePostBody } from '@/features/guia/components/GuidePostBody';
import { GuideFAQ } from '@/features/guia/components/GuideFAQ';
import { TableOfContents } from '@/features/guia/components/TableOfContents';
import { ReadingProgressBar } from '@/features/guia/components/ReadingProgressBar';
import { CopyArticleButton } from '@/features/guia/components/CopyArticleButton';

// Import estático de cada corpo .mdx — compilado em build time pelo
// @next/mdx. Adicionar uma linha aqui ao criar um novo artigo.
import LongevidadePrevencaoContent from '@/content/guia/longevidade-prevencao/index.mdx';
import LinguagemFelinosContent from '@/content/guia/linguagem-felinos/index.mdx';
import AlimentacaoNaturalContent from '@/content/guia/alimentacao-natural/index.mdx';
import PetpointNovaFaseContent from '@/content/guia/petpoint-nova-fase/index.mdx';
import ComoEscovarDentesContent from '@/content/guia/como-escovar-dentes/index.mdx';
import SinaisDorSilenciosaContent from '@/content/guia/sinais-dor-silenciosa/index.mdx';
import VacinasObrigatoriasFilhotesContent from '@/content/guia/vacinas-obrigatorias-filhotes/index.mdx';

const CONTENT_REGISTRY: Record<string, ComponentType> = {
  'longevidade-prevencao': LongevidadePrevencaoContent,
  'linguagem-felinos': LinguagemFelinosContent,
  'alimentacao-natural': AlimentacaoNaturalContent,
  'petpoint-nova-fase': PetpointNovaFaseContent,
  'como-escovar-dentes': ComoEscovarDentesContent,
  'sinais-dor-silenciosa': SinaisDorSilenciosaContent,
  'vacinas-obrigatorias-filhotes': VacinasObrigatoriasFilhotesContent,
};

const SITE_URL = 'https://www.meupetpoint.com.br';

interface Props {
  params: Promise<{ slug: string }>;
}

/* ── Static generation ──────────────────────────────────────────────────── */

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

/* ── Per-page metadata ──────────────────────────────────────────────────── */

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const canonicalUrl = `${SITE_URL}/guia/${post.slug}`;
  const profile = getAuthorProfile(post.author);
  const authorUrl = profile ? `${SITE_URL}/#${profile.anchor}` : undefined;
  const previewImage = post.coverImage.url.endsWith('.svg') ? sitePreviewImage : post.coverImage;

  return {
    metadataBase: new URL(SITE_URL),
    title: `${post.title} | Guia do Tutor PetPoint`,
    description: post.excerpt,
    authors: [{ name: post.author, url: authorUrl }],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonicalUrl,
      images: [previewImage],
      type: 'article',
      publishedTime: post.date,
      authors: authorUrl ? [authorUrl] : undefined,
      tags: post.tags,
      locale: 'pt_BR',
      siteName: 'PetPoint',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [previewImage],
    },
  };
}

/* ── Page Component ─────────────────────────────────────────────────────── */

export default async function GuideArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const Content = CONTENT_REGISTRY[slug];
  if (!post || !post.published || !Content) notFound();

  const canonicalUrl = `${SITE_URL}/guia/${post.slug}`;
  const authorProfile = getAuthorProfile(post.author);
  const authorUrl = authorProfile ? `${SITE_URL}/#${authorProfile.anchor}` : undefined;
  const articlePlainText = `${post.title}\n\n${markdownToPlainText(post.content)}`;
  const formattedDate = new Date(post.date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.meupetpoint.com.br/' },
          { '@type': 'ListItem', position: 2, name: 'Guia do Tutor', item: 'https://www.meupetpoint.com.br/guia' },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#post`,
        headline: post.title,
        description: post.excerpt,
        image: new URL(post.coverImage.url, SITE_URL).href,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: 'pt-BR',
        author: {
          '@type': 'Person',
          '@id': authorUrl,
          name: post.author,
          url: authorUrl,
        },
        publisher: { '@id': 'https://www.meupetpoint.com.br/#business' },
        url: canonicalUrl,
        ...(post.mentions && post.mentions.length > 0
          ? {
              mentions: post.mentions.map((mention) => ({
                '@type': 'Organization',
                name: mention.name,
                url: mention.url,
              })),
            }
          : {}),
      },
      ...(post.faqs && post.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: post.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <ReadingProgressBar />

      {/* Hero do artigo */}
      <header className="relative h-[50vh] min-h-[400px] overflow-hidden bg-brand-900">
        <img
          src={post.coverImage.url}
          alt={post.coverImage.alt}
          width={post.coverImage.width}
          height={post.coverImage.height}
          className={`absolute inset-0 w-full h-full opacity-50 ${post.coverImage.height > post.coverImage.width ? 'object-contain object-right' : 'object-cover'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/60 to-transparent" />
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-end pb-12 z-10">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/guia" className="hover:text-white transition-colors">Guia do Tutor</Link>
            <span>/</span>
            <span className="text-white/70">{post.title}</span>
          </nav>
          <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest uppercase bg-accent-500 text-white rounded-full w-fit">
            {post.category}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-3xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
            <div className="flex items-center gap-4 text-white/60 text-sm">
              <a href="#sobre-o-autor" className="underline underline-offset-4 hover:text-white">
                {post.author}
              </a>
              <span>·</span>
              <time dateTime={post.date}>{formattedDate}</time>
              <span>·</span>
              <span>{post.readingTime} min de leitura</span>
            </div>
            <CopyArticleButton text={articlePlainText} />
          </div>
        </div>
      </header>

      {/* Corpo do artigo */}
      <section className="container mx-auto px-6 py-16 max-w-5xl">
        <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-16">
          <TableOfContents headings={post.headings} />

          <div className="min-w-0 max-w-[720px]">
            <GuidePostBody Content={Content} slug={post.slug} title={post.title} url={canonicalUrl} />
            {post.relatedService && (
              <Link
                href={post.relatedService.href}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                {post.relatedService.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            )}

            {/* Bio do autor + CTA */}
            <div className="mt-14 pt-10 border-t border-brand-100">
              <div id="sobre-o-autor" className="flex flex-col sm:flex-row sm:items-center gap-5 mb-10 scroll-mt-28">
                {authorProfile ? (
                  <img
                    src={authorProfile.image}
                    alt={`Retrato de ${post.author}, ${authorProfile.role} na PetPoint`}
                    className="w-16 h-16 rounded-full object-cover shrink-0 shadow-md"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center shrink-0 font-serif text-xl text-brand-600">
                    {post.author.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-serif text-lg text-brand-black">{post.author}</p>
                  {authorProfile && (
                    <>
                      <p className="text-sm text-brand-gray">{authorProfile.role} · PetPoint</p>
                      <p className="mt-1 text-sm text-brand-gray">{authorProfile.description}</p>
                      {authorProfile.crmv && <p className="mt-1 text-sm text-brand-gray">{authorProfile.crmv}</p>}
                    </>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-brand-900 text-white px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                <div>
                  <p className="font-serif text-xl md:text-2xl mb-1">Ficou com alguma dúvida?</p>
                  <p className="text-white/60 text-sm">Fale com a nossa equipe pelo WhatsApp e agende uma avaliação.</p>
                </div>
                <a
                  href={clinicContact.whatsapp}
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-xl shadow-black/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>

            {post.faqs && <GuideFAQ faqs={post.faqs} />}

            <div className="flex items-center justify-between pt-8 mt-10">
              <Link
                href="/guia"
                className="inline-flex items-center gap-2 text-brand-gray hover:text-brand-black text-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Todos os artigos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
