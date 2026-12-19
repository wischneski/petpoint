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
        source: '/pet-shop',
        destination: 'https://www.meupetpoint.com.br/pet-shop-morro-da-fumaca',
        statusCode: 301,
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
