import { SITE_URL } from '../lib/site';

const routesConfig = [
  { path: '', priority: 1.0, changeFrequency: 'daily' },
  { path: '/terms', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/refund-policy', priority: 0.5, changeFrequency: 'monthly' },
];

export default function sitemap() {
  const staticRoutes = routesConfig.map((item) => ({
    url: new URL(item.path, SITE_URL).toString(),
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
  return staticRoutes;
}