import { getSiteUrl } from '../lib/siteConfig';

export default function robots() {
  const siteUrl = getSiteUrl();
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false';

  if (!allowIndexing) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/login', '/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
