import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  async redirects() {
    return [
      {
        source: '/informacoes-legais',
        destination: 'https://www.meupetpoint.com.br/privacidade',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'meupetpoint[.]com[.]br' }],
        destination: 'https://www.meupetpoint.com.br/:path*',
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['rehype-slug'],
  },
});

export default withMDX(nextConfig);
