import { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.avedatechnologies.com';
  const now = new Date();

  // 1. Core Priority Pages (Home, Services, Products)
  const corePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/web-development`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/app-development`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-automation`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/digital-marketing`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/digital-marketing/pricing`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services/seo-optimization`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ui-ux-design`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  // 2. High-Trust Business & Portfolio Pages
  const businessPages: MetadataRoute.Sitemap = [
    '/case-studies',
    '/works',
    '/industries',
    '/about',
    '/contact',
    '/partners',
    '/deepak-yadav',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 3. Knowledge Base & International Pages
  const internationalAndContentPages: MetadataRoute.Sitemap = [
    '/insides',
    '/canada',
    '/australia',
    '/netherlands',
    '/usa',
    '/uk',
    '/sweden',
    '/singapore',
    '/france',
    '/kenya',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // 4. Dynamic Insights Blog Articles
  const insightPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // 5. Trust, Compliance & Legal Policies
  const legalPages: MetadataRoute.Sitemap = [
    '/privacy-policy',
    '/terms-and-conditions',
    '/ai-disclaimer',
    '/booking-policy',
    '/cookie-policy',
    '/disclaimer',
    '/dpa',
    '/grievance-policy',
    '/refund-policy',
    '/saas-agreement',
    '/secure-payments-policy',
    '/subscription-terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.4,
  }));

  return [
    ...corePages,
    ...businessPages,
    ...internationalAndContentPages,
    ...insightPages,
    ...legalPages,
  ];
}
