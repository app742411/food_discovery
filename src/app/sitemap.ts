import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://palatebykaran.example.com';
  const routes = ['', '/privacy', '/terms', '/refund', '/support', '/delete-account'];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date()
  }));
}
