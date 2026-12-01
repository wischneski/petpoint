import type { ImageMetadata } from '@/types';

/** Pergunta frequente — usada no schema FAQPage (AEO) e na seção de FAQ do artigo */
export interface GuideFAQ {
  question: string;
  answer: string;
}

/** Entidade externa citada no artigo (ex: WSAVA, AVMA) — vira `mentions` no schema BlogPosting (GEO) */
export interface GuideMention {
  name: string;
  url: string;
}

/** Frontmatter extraído dos arquivos .mdx */
export interface GuidePostMeta {
  title: string;
  slug: string;
  date: string;          // ISO 8601 string: "YYYY-MM-DD"
  author: string;
  category: string;
  tags: string[];
  excerpt: string;
  coverImage: ImageMetadata;
  readingTime: number;   // minutos estimados de leitura
  published: boolean;
  relatedService?: { href: string; label: string };
  faqs?: GuideFAQ[];         // perguntas frequentes do artigo (opcional)
  mentions?: GuideMention[]; // entidades externas citadas no artigo (opcional)
}

/** Heading extraído do corpo do artigo, usado para montar o sumário (TOC) */
export interface TocHeading {
  id: string;
  text: string;
  depth: 2 | 3;
}

/** Post completo, com o conteúdo MDX como string serializada */
export interface GuidePost extends GuidePostMeta {
  content: string;         // corpo bruto do .mdx (sem frontmatter) — usado para TOC/texto puro, não para renderizar
  headings: TocHeading[];  // headings h2/h3 extraídos para o sumário
}

/** Resultado paginado para listagem de posts */
export interface GuideListResult {
  posts: GuidePostMeta[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/** Filtros disponíveis para a listagem */
export interface GuideFilters {
  category?: string;
  tag?: string;
  author?: string;
  search?: string;
}
