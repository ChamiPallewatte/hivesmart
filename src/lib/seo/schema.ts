/**
 * Structured Data (JSON-LD) Generator
 * Full compliance with Google Search Central, Speakable, and AI Answer Engine (GEO) specifications.
 */

import { SITE_CONFIG } from '../../config/site';
import { SERVICES } from '../../config/services';
import type { StaticBlogPost } from '../database/initial-posts';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    alternateName: ['HiveSmart Digital Solutions', 'Hive smart'],
    url: SITE_CONFIG.url,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.url}/images/logo-icon.png`,
      width: 512,
      height: 512,
      caption: `${SITE_CONFIG.name} Official Logo`
    },
    image: `${SITE_CONFIG.url}/images/logo-full.png`,
    description: SITE_CONFIG.description,
    areaServed: [
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'City', name: 'Abu Dhabi' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'City', name: 'Colombo' },
      { '@type': 'City', name: 'Kegalle' },
      { '@type': 'Country', name: 'Sri Lanka' },
      { '@type': 'Country', name: 'Worldwide' }
    ],
    knowsAbout: [
      'Website Development Dubai',
      'Website Development Sri Lanka',
      'Custom Website Development',
      'WordPress Website Development',
      'Ecommerce Website Development',
      'Technical SEO & Core Web Vitals',
      'ATS-Friendly CV Design',
      'Mobile Application Development (iOS, Android, Flutter)'
    ],
    sameAs: [
      SITE_CONFIG.social.github,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.facebook
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.contacts.sriLanka.phoneTel,
        contactType: 'customer support',
        areaServed: 'LK',
        availableLanguage: ['en', 'si']
      },
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.contacts.dubai.phoneTel,
        contactType: 'customer support',
        areaServed: ['AE', 'GCC'],
        availableLanguage: ['en', 'ar']
      }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'HiveSmart Digital Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Development Dubai',
            url: `${SITE_CONFIG.url}/website-development-dubai/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Development Sri Lanka',
            url: `${SITE_CONFIG.url}/website-development-sri-lanka/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'ATS-Friendly CV Design',
            url: `${SITE_CONFIG.url}/services/cv-design/`
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mobile App Development',
            url: `${SITE_CONFIG.url}/services/mobile-app-development/`
          }
        }
      ]
    }
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    url: SITE_CONFIG.url,
    name: SITE_CONFIG.name,
    inLanguage: 'en',
    description: SITE_CONFIG.tagline,
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/services/?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

export function getWebPageSchema(options: {
  url: string;
  title: string;
  description: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}) {
  return {
    '@context': 'https://schema.org',
    '@type': options.pageType || 'WebPage',
    '@id': `${options.url}#webpage`,
    url: options.url,
    name: options.title,
    description: options.description,
    inLanguage: 'en',
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`
    },
    about: {
      '@id': `${SITE_CONFIG.url}/#organization`
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'header p']
    }
  };
}

export function getLocalBusinessSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE_CONFIG.url}/#local-lk`,
      name: `${SITE_CONFIG.name} - Sri Lanka Website Development Office`,
      url: `${SITE_CONFIG.url}/website-development-sri-lanka/`,
      image: `${SITE_CONFIG.url}/images/logo-full.png`,
      telephone: SITE_CONFIG.contacts.sriLanka.phoneTel,
      priceRange: '$$',
      currenciesAccepted: 'LKR, USD',
      hasMap: SITE_CONFIG.contacts.sriLanka.googleMapsUrl,
      parentOrganization: {
        '@id': `${SITE_CONFIG.url}/#organization`
      },
      sameAs: [
        SITE_CONFIG.social.github,
        SITE_CONFIG.social.linkedin,
        SITE_CONFIG.social.facebook
      ],
      areaServed: [
        { '@type': 'City', name: 'Colombo' },
        { '@type': 'City', name: 'Kegalle' },
        { '@type': 'City', name: 'Kandy' },
        { '@type': 'Country', name: 'Sri Lanka' }
      ],
      knowsAbout: [
        'Website Development',
        'Custom Web Development',
        'WordPress Website Development',
        'Ecommerce Website Development',
        'SEO Optimization'
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.contacts.sriLanka.city,
        addressLocality: SITE_CONFIG.contacts.sriLanka.city,
        addressRegion: 'Sabaragamuwa',
        addressCountry: 'LK'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '7.2513',
        longitude: '80.3464'
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        opens: '09:00',
        closes: '18:00'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE_CONFIG.url}/#local-uae`,
      name: `${SITE_CONFIG.name} - Dubai Website Development Office`,
      url: `${SITE_CONFIG.url}/website-development-dubai/`,
      image: `${SITE_CONFIG.url}/images/logo-full.png`,
      telephone: SITE_CONFIG.contacts.dubai.phoneTel,
      priceRange: '$$$',
      currenciesAccepted: 'AED, USD',
      hasMap: SITE_CONFIG.contacts.dubai.googleMapsUrl,
      parentOrganization: {
        '@id': `${SITE_CONFIG.url}/#organization`
      },
      sameAs: [
        SITE_CONFIG.social.github,
        SITE_CONFIG.social.linkedin,
        SITE_CONFIG.social.facebook
      ],
      areaServed: [
        { '@type': 'City', name: 'Dubai' },
        { '@type': 'City', name: 'Abu Dhabi' },
        { '@type': 'City', name: 'Sharjah' },
        { '@type': 'Country', name: 'United Arab Emirates' }
      ],
      knowsAbout: [
        'Website Development Dubai',
        'Custom Web Design UAE',
        'WordPress Development Dubai',
        'Ecommerce Website Development UAE',
        'Technical SEO'
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.contacts.dubai.fullAddress,
        addressLocality: 'Dubai',
        addressRegion: 'Dubai',
        addressCountry: 'AE'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '25.2631',
        longitude: '55.3255'
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '09:00',
        closes: '20:00'
      }
    }
  ];
}

export function getServiceSchema(service: {
  title: string;
  description: string;
  slug: string;
  url?: string;
  areaServed?: Array<{ '@type': string; name: string }>;
  offers?: { priceCurrency: string; lowPrice: string; offerCount?: string };
}) {
  const serviceUrl = service.url || `${SITE_CONFIG.url}/services/${service.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: service.title,
    serviceType: service.title,
    ...(service.offers
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: service.offers.priceCurrency,
            lowPrice: service.offers.lowPrice,
            ...(service.offers.offerCount ? { offerCount: service.offers.offerCount } : {}),
            availability: 'https://schema.org/InStock'
          }
        }
      : {}),
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url
    },
    areaServed: service.areaServed || [
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Sri Lanka' },
      { '@type': 'Country', name: 'Worldwide' }
    ],
    availableChannel: [
      {
        '@type': 'ServiceChannel',
        serviceUrl: `https://wa.me/${SITE_CONFIG.contacts.dubai.whatsappNumber}`,
        servicePhone: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.contacts.dubai.phoneTel,
          areaServed: 'AE'
        }
      },
      {
        '@type': 'ServiceChannel',
        serviceUrl: `https://wa.me/${SITE_CONFIG.contacts.sriLanka.whatsappNumber}`,
        servicePhone: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.contacts.sriLanka.phoneTel,
          areaServed: 'LK'
        }
      }
    ],
    url: serviceUrl,
    description: service.description
  };
}

export function getServicesItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'HiveSmart Core Digital Services',
    itemListElement: SERVICES.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `${SITE_CONFIG.url}/services/${service.slug}/`,
      description: service.shortDescription
    }))
  };
}

export function getBlogCollectionSchema(posts: StaticBlogPost[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_CONFIG.url}/blog/#blog`,
    name: `${SITE_CONFIG.name} Digital Growth & Engineering Blog`,
    url: `${SITE_CONFIG.url}/blog/`,
    inLanguage: 'en',
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_CONFIG.url}/blog/${post.slug}/`,
      datePublished: post.publishedAt,
      author: {
        '@type': 'Person',
        name: post.author
      }
    }))
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  image?: string;
  wordCount?: number;
  articleSection?: string;
  keywords?: string[];
}) {
  const articleUrl = `${SITE_CONFIG.url}/blog/${article.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`
    },
    inLanguage: 'en',
    headline: article.title,
    description: article.description,
    image: article.image || `${SITE_CONFIG.url}/images/logo-full.png`,
    ...(article.wordCount ? { wordCount: article.wordCount } : {}),
    ...(article.articleSection ? { articleSection: article.articleSection } : {}),
    ...(article.keywords?.length ? { keywords: article.keywords.join(', ') } : {}),
    author: {
      '@type': 'Person',
      name: article.author,
      url: `${SITE_CONFIG.url}/about/`
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/images/logo-icon.png`
      }
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.url}${item.url}`
    }))
  };
}
