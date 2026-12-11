import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';
import { SERVICES } from '../config/services';
import { getAllPosts } from '../lib/database/initial-posts';

export const prerender = false;

export const GET: APIRoute = async () => {
  const publishedPosts = getAllPosts();

  const serviceLines = SERVICES.map(
    (s) => `- [${s.title}](${SITE_CONFIG.url}/services/${s.slug}/): ${s.shortDescription}`
  ).join('\n');

  const blogLines = publishedPosts
    .map((p) => `- [${p.title}](${SITE_CONFIG.url}/blog/${p.slug}/): ${p.description}`)
    .join('\n');

  const body = `# ${SITE_CONFIG.name} (${SITE_CONFIG.legalName})

> ${SITE_CONFIG.description}

## Regional Hubs & Direct Contact
- **Dubai / UAE Office**: ${SITE_CONFIG.contacts.dubai.fullAddress} | Phone: ${SITE_CONFIG.contacts.dubai.phoneDisplay} | WhatsApp: https://wa.me/${SITE_CONFIG.contacts.dubai.whatsappNumber}
- **Sri Lanka Office**: ${SITE_CONFIG.contacts.sriLanka.fullAddress} | Phone: ${SITE_CONFIG.contacts.sriLanka.phoneDisplay} | WhatsApp: https://wa.me/${SITE_CONFIG.contacts.sriLanka.whatsappNumber}

## Primary Location Landing Pages & Starting Prices
- [Website Development Dubai (UAE)](${SITE_CONFIG.url}/website-development-dubai/): Websites starting from 500 AED. Custom corporate websites, bilingual English/Arabic (RTL) builds, UAE ecommerce stores (Telr, Stripe, Network International), and high-speed Google SEO web development in Dubai.
- [Website Development Sri Lanka](${SITE_CONFIG.url}/website-development-sri-lanka/): Websites starting from 50,000 LKR. High-speed corporate websites, custom WordPress, and PayHere/local bank ecommerce stores for Colombo, Kegalle, Kandy, and island-wide Sri Lanka.

## Core Services
${serviceLines}

## Key Pages
- [Homepage](${SITE_CONFIG.url}/)
- [All Services](${SITE_CONFIG.url}/services/)
- [About HiveSmart](${SITE_CONFIG.url}/about/)
- [Contact & WhatsApp Hubs](${SITE_CONFIG.url}/contact/)
- [Full Machine-Readable Context (llms-full.txt)](${SITE_CONFIG.url}/llms-full.txt)

## Published Guides & Blog Articles
${blogLines}
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300'
    }
  });
};
