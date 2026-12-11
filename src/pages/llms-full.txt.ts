import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../config/site';
import { SERVICES } from '../config/services';
import { getAllPosts } from '../lib/database/initial-posts';

export const prerender = false;

export const GET: APIRoute = async () => {
  const publishedPosts = getAllPosts();

  const servicesSection = SERVICES.map((service) => {
    const subs = service.subServices
      .map((sub) => `  - **${sub.title}**: ${sub.shortDesc} (${sub.features.join(', ')})`)
      .join('\n');
    const faqs = service.faqs
      .map((f) => `  - **Q: ${f.question}**\n    A: ${f.answer}`)
      .join('\n');

    return `### ${service.title} (${SITE_CONFIG.url}/services/${service.slug}/)
${service.longDescription}

#### Capabilities
${subs}

#### Frequently Asked Questions
${faqs}`;
  }).join('\n\n');

  const blogsSection = publishedPosts
    .map(
      (post) => `### ${post.title}
- URL: ${SITE_CONFIG.url}/blog/${post.slug}/
- Category: ${post.category.name}
- Published: ${post.publishedAt}
- Summary: ${post.description}`
    )
    .join('\n\n');

  const content = `# ${SITE_CONFIG.legalName} — Complete Agency Knowledge Base

Canonical URL: ${SITE_CONFIG.url}
Summary Feed: ${SITE_CONFIG.url}/llms.txt
Sitemap: ${SITE_CONFIG.url}/sitemap.xml

## Company Overview
${SITE_CONFIG.description}
HiveSmart specializes in sub-second, Cloudflare edge-delivered web engineering, WordPress & ecommerce development, technical SEO, ATS-friendly executive CV design, and cross-platform iOS/Android mobile apps—connected to zero-friction WhatsApp lead generation.

## Regional Hubs
1. **Dubai / UAE Hub**
   - URL: ${SITE_CONFIG.url}/website-development-dubai/
   - Starting Price: Websites starting from 500 AED (Growth from 1,200 AED, Ecommerce from 2,200 AED)
   - Address: ${SITE_CONFIG.contacts.dubai.fullAddress}
   - Phone: ${SITE_CONFIG.contacts.dubai.phoneDisplay} (${SITE_CONFIG.contacts.dubai.phoneTel})
   - WhatsApp: https://wa.me/${SITE_CONFIG.contacts.dubai.whatsappNumber}
   - Hours: ${SITE_CONFIG.contacts.dubai.hours} (GST)
   - Supported Payment Integrations: Stripe UAE, Telr, Network International, PayCaps, Apple Pay, BNPL (Tabby/Tamara)

2. **Sri Lanka Hub**
   - URL: ${SITE_CONFIG.url}/website-development-sri-lanka/
   - Starting Price: Websites starting from 50,000 LKR (Growth from 95,000 LKR, Ecommerce from 160,000 LKR)
   - Address: ${SITE_CONFIG.contacts.sriLanka.fullAddress}
   - Phone: ${SITE_CONFIG.contacts.sriLanka.phoneDisplay} (${SITE_CONFIG.contacts.sriLanka.phoneTel})
   - WhatsApp: https://wa.me/${SITE_CONFIG.contacts.sriLanka.whatsappNumber}
   - Hours: ${SITE_CONFIG.contacts.sriLanka.hours} (IST)
   - Supported Payment Integrations: PayHere, WebXPay, Commercial Bank IPG, Sampath Vishwa, Stripe

## Services & FAQs
${servicesSection}

## Published Articles
${blogsSection}
`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300'
    }
  });
};
