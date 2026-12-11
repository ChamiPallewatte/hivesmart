import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';
import { getAllPosts } from '../lib/database/initial-posts';

export const prerender = false;

const CORE_PAGES = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/website-development-dubai/', changefreq: 'weekly', priority: '0.95' },
  { path: '/website-development-sri-lanka/', changefreq: 'weekly', priority: '0.95' },
  { path: '/services/website-development/', changefreq: 'weekly', priority: '0.95' },
  { path: '/services/', changefreq: 'weekly', priority: '0.9' },
  { path: '/services/cv-design/', changefreq: 'weekly', priority: '0.85' },
  { path: '/services/mobile-app-development/', changefreq: 'weekly', priority: '0.85' },
  { path: '/blog/', changefreq: 'daily', priority: '0.85' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.85' },
  { path: '/about/', changefreq: 'monthly', priority: '0.8' }
];

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().split('T')[0];
  const publishedPosts = getAllPosts();

  const coreXml = CORE_PAGES.map(
    (p) => `  <url>
    <loc>${SITE_CONFIG.url}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  ).join('\n');

  const blogXml = publishedPosts
    .map((post) => {
      const lastmod = (post.updatedAt || post.publishedAt).split('T')[0];
      return `  <url>
    <loc>${SITE_CONFIG.url}/blog/${post.slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${coreXml}
${blogXml}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300'
    }
  });
};
