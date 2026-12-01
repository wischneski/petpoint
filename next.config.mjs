import createMDX from '@next/mdx';

const legacySpecialties = [
  'clinica-geral',
  'oncologia-cirurgia',
  'odontologia',
  'vacinacao',
  'raio-x-digital',
  'ultrassonografia',
  'endoscopia',
  'eletroquimioterapia',
  'urgencias-emergencias',
];

const legacyGuideArticles = [
  'longevidade-prevencao',
  'linguagem-felinos',
  'alimentacao-natural',
  'petpoint-nova-fase',
  'como-escovar-dentes',
  'sinais-dor-silenciosa',
  'vacinas-obrigatorias-filhotes',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  async redirects() {
    const legacyRoutes = [
      ['/blog', '/guia'],
      ['/blog/caes', '/guia/caes'],
      ['/blog/gatos', '/guia/gatos'],
      ['/blog/especialidades', '/clinica-veterinaria'],
      ['/blog/petshop', '/pet-shop'],
      ['/blog/estetica', '/banho-e-tosa'],
      ...legacySpecialties.map((slug) => [`/blog/especialidades/${slug}`, `/clinica-veterinaria/${slug}`]),
      ...legacyGuideArticles.map((slug) => [`/blog/${slug}`, `/guia/${slug}`]),
      ['/images/blog/:path+', '/images/guia/:path+'],
    ];

    return [
      ...legacyRoutes.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      // Preserve the site's trailing-slash policy after matching legacy URLs.
      { source: '/:path+/', destination: '/:path+', permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['rehype-slug'],
  },
});

export default withMDX(nextConfig);
