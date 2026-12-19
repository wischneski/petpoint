/**
 * app/sitemap.ts — Dynamic Sitemap
 *
 * Gera o sitemap.xml durante o build.
 * Substitui o antigo public/sitemap.xml, que só listava a homepage —
 * as rotas do guia e da clínica não eram descobertas pelo
 * Google/crawlers de IA por não estarem no sitemap.
 *
 * Puxa slugs dinamicamente de getAllPostSlugs()/getAllSpecialtySlugs(),
 * então novos artigos/especialidades entram automaticamente no próximo build.
 */

import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/features/guia/lib/mdx';
import { getAllSpecialtySlugs } from '@/features/especialidades/data';
import { petShopPath, veterinaryOnCallPath } from '@/features/services/contact';

const BASE_URL = 'https://www.meupetpoint.com.br';
type SitemapEntry = MetadataRoute.Sitemap[number];

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const specialtySlugs = getAllSpecialtySlugs();

  const staticRoutes: SitemapEntry[] = [
    {
      url: BASE_URL,
      lastModified: '2026-06-01',
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${BASE_URL}/images/fachada.webp`,
        `${BASE_URL}/images/services/clinica.webp`,
        `${BASE_URL}/images/services/estetica.webp`,
        `${BASE_URL}/images/services/petshop.webp`,
        `${BASE_URL}/images/clinica/interior.webp`,
        `${BASE_URL}/images/team/vini.webp`,
        `${BASE_URL}/images/meta/logo.webp`,
      ],
    },
    {
      url: `${BASE_URL}/guia`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/guia/caes`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/guia/gatos`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/clinica-veterinaria`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}${veterinaryOnCallPath}`,
    },
    {
      url: `${BASE_URL}/banho-e-tosa`,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${BASE_URL}/images/services/estetica.webp`],
    },
    {
      url: `${BASE_URL}${petShopPath}`,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${BASE_URL}/images/services/petshop.webp`],
    },
    {
      url: `${BASE_URL}/sobre`,
      images: [`${BASE_URL}/images/fachada.webp`],
    },
    {
      url: `${BASE_URL}/contato`,
    },
    {
      url: `${BASE_URL}/privacidade`,
    },
  ];

  const specialtyRoutes: SitemapEntry[] = specialtySlugs.map(({ slug }) => ({
    url: `${BASE_URL}/clinica-veterinaria/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const postRoutes: SitemapEntry[] = posts.map((post) => ({
    url: `${BASE_URL}/guia/${post.slug}`,
    lastModified: post.date,
    changeFrequency: 'monthly',
    priority: 0.6,
    ...(post.coverImage.url.includes('placeholder') ? {} : { images: [`${BASE_URL}${post.coverImage.url}`] }),
  }));

  return [...staticRoutes, ...specialtyRoutes, ...postRoutes];
}
