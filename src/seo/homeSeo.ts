/**
 * Homepage SEO data shared by the runtime page (`pages/Home.tsx`) and the
 * build-time prerender (`seo/routes.ts`), so both emit the same tags.
 */

import { QUOTES } from '@/components/home/quotes.data';
import { HOME_ALL_FAQ } from './faqContent';
import {
  SITE_NAME,
  SITE_URL,
  abs,
  faqSchema,
  organizationSchema,
  reviewSchema,
  softwareApplicationSchema,
  webPageSchema,
  websiteSchema,
} from './schema';

export const HOME_TITLE =
  'ReadonlyREST | Security and Multitenancy for Elasticsearch and Kibana';
export const HOME_DESCRIPTION =
  'Run a thousand isolated tenants on one Elasticsearch cluster. ReadonlyREST adds SSO, access control down to fields and documents, and a separate Kibana space for each tenant.';
export const HOME_IMAGE_ALT =
  'ReadonlyREST, a deer standing alert, symbolizing vigilant Elasticsearch security';
export const HOME_KEYWORDS =
  'Elasticsearch security, Kibana security, Elastic stack authentication, LDAP, SAML, Kibana multi-tenancy, ReadonlyREST, ECK security, Elasticsearch plugin';

export const HOME_JSON_LD: readonly unknown[] = [
  organizationSchema(),
  websiteSchema(),
  softwareApplicationSchema(),
  webPageSchema({
    url: '/',
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    image: '/images/hero-deer.png',
    breadcrumbs: [{ name: 'Home', url: '/' }],
  }),
  // Reviews mirror the testimonials shown on the page.
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/#product-reviews`,
    name: 'ReadonlyREST for Elasticsearch and Kibana',
    image: abs('/images/hero-deer.png'),
    description:
      'Enterprise security plugin for the Elastic stack: authentication, authorization, audit and multi-tenancy.',
    brand: { '@type': 'Brand', name: SITE_NAME },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: String(QUOTES.length),
      bestRating: '5',
    },
    review: QUOTES.map((q) =>
      reviewSchema({ body: q.quote, author: q.name, organization: q.org }),
    ),
  },
  faqSchema(HOME_ALL_FAQ),
];
