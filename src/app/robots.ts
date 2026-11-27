import { MetadataRoute } from 'next';

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const BASE_URL = rawSiteUrl && !rawSiteUrl.includes('localhost') ? rawSiteUrl.replace(/\/$/, '') : 'https://bengalcampus.in';

export default function robots(): MetadataRoute.Robots {
  const privateRoutes = [
    '/api/',
    '/admin',
    '/dashboard',
    '/thank-you',
    '/data-deletion',
    '/*?*preselect=',
    '/*?*branch=',
    '/*?*colleges=',
  ];

  const publicAllow = [
    '/',
    '/privacy-policy',
    '/privacy',
    '/guides',
    '/guides/*',
    '/blog',
    '/blog/*',
    '/colleges',
    '/colleges/*',
    '/courses',
    '/courses/*',
    '/resources',
    '/resources/*',
    '/images/',
    '/icon*.png',
    '/apple-touch-icon.png',
    '/_next/static/',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: publicAllow,
        disallow: privateRoutes,
      },
      {
        userAgent: 'Googlebot',
        allow: [...publicAllow, '/google*.html'],
        disallow: privateRoutes,
      },
      {
        userAgent: 'Googlebot-Image',
        allow: ['/images/', '/public/'],
      },
      {
        userAgent: 'Bingbot',
        allow: publicAllow,
        disallow: privateRoutes,
      },
      // Modern AI Search Crawlers (Perplexity, ChatGPT Search, Claude, Apple Intelligence)
      {
        userAgent: [
          'PerplexityBot',
          'Claude-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'Applebot',
          'Applebot-Extended',
          'cohere-ai',
        ],
        allow: '/',
        disallow: ['/api/', '/admin', '/dashboard'],
      },
      // Block aggressive commercial scrapers to conserve server resources
      {
        userAgent: ['AhrefsBot', 'SemrushBot', 'DotBot', 'MJ12bot'],
        disallow: '/',
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
