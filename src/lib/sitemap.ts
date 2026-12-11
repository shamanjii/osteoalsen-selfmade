import { getAllSlugs } from './posts';
import { RUBRICS } from './taxonomy';

export interface SitemapUrl {
  url: string;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

// Helper function to ensure URLs have trailing slashes (matches Next.js trailingSlash: true config)
function ensureTrailingSlash(url: string): string {
  if (url === 'https://www.osteoalsen.de') {
    // Homepage doesn't need trailing slash
    return url;
  }
  return url.endsWith('/') ? url : `${url}/`;
}

export async function generateSitemap(): Promise<SitemapUrl[]> {
  const baseUrl = 'https://www.osteoalsen.de';

  // Statische Seiten mit hoher Priorität
  const staticPages: SitemapUrl[] = [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/terminbuchung`),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen`),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/rueckenschmerzen`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/arthrose-gelenkbeschwerden`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/kopfschmerzen-migraene`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/nackenschmerzen`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/sportosteopathie`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/verdauungsbeschwerden`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/behandlungen/stress-burnout`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/osteopathie-rotherbaum`),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/osteopathie-eimsbuettel`),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // Removed: /osteopath-hamburg (redirects to /)
    {
      url: ensureTrailingSlash(`${baseUrl}/osteopathie-kosten-hamburg`),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // Removed: /heilpraktiker-osteopathie-hamburg (redirects to /was-ist-osteopathie)
    {
      url: ensureTrailingSlash(`${baseUrl}/rueckenschmerzen-osteopathie-hamburg`),
      changeFrequency: 'monthly',
      priority: 0.92,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/was-ist-osteopathie`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Removed: /kosten-ablauf (redirects to /osteopathie-kosten-hamburg/)
    {
      url: ensureTrailingSlash(`${baseUrl}/faq`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/wissen`),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/ueber-mich`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/blog`),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Removed: /patienteninfos (redirects to /faq)
    {
      url: ensureTrailingSlash(`${baseUrl}/datenschutz`),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: ensureTrailingSlash(`${baseUrl}/impressum`),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Blog-Kategorie-Seiten
  const categories = RUBRICS.map(r => r.slug);

  const categoryPages: SitemapUrl[] = categories.map(category => ({
    url: ensureTrailingSlash(`${baseUrl}/blog/category/${category}`),
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  // Blog-Artikel dynamisch hinzufügen
  const blogSlugs = await getAllSlugs();
  const blogPages: SitemapUrl[] = blogSlugs.map(slug => ({
    url: ensureTrailingSlash(`${baseUrl}/blog/${slug}`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...blogPages];
}

export async function generateSitemapXml(): Promise<string> {
  const urls = await generateSitemap();

  const urlElements = urls.map(({ url, changeFrequency, priority }) => `
  <url>
    <loc>${url}</loc>
    <changefreq>${changeFrequency}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;
}