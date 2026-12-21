/**
 * Plain-text copies of FAQ content for JSON-LD.
 *
 * Why a separate file: Google's FAQPage schema requires plain strings, but the
 * UI version has JSX with <a> links. Rather than stripping JSX at runtime
 * (fragile), we keep parallel plain-text versions here.
 *
 * Rule of thumb: edit the JSX in Faq.tsx / FaqProduct.tsx, then update the
 * matching string below. Keep wording identical so users see what search engines see.
 */

import type { FaqPair } from './schema';

/** FAQ on the homepage. Mirrors the FAQ array in components/home/Faq.tsx. */
export const HOME_FAQ: readonly FaqPair[] = [
  {
    q: 'Is there a free trial?',
    a: 'Yes, four weeks. If you need more time to finish your PoC, just ask and we will extend it. We also help with architecture and configuration during your trial at no cost.',
  },
  {
    q: 'Do I need both the Elasticsearch and Kibana plugins?',
    a: 'If you use Kibana or want multitenancy and SSO, yes. Install the Elasticsearch plugin along with our universal Kibana plugin, and keep their version numbers aligned.',
  },
  {
    q: 'Why a yearly subscription?',
    a: 'Security is ongoing work, not a box you buy once and forget. Subscriptions fund steady releases every 3 to 4 weeks with security fixes, new features, and compatibility for new Elastic versions.',
  },
  {
    q: 'Do all the latest Kibana apps work?',
    a: 'The majority do. A few of the newest apps are not supported yet, and we keep expanding compatibility with every release.',
  },
  {
    q: 'Do you support older Elastic versions?',
    a: 'Yes, paying customers get support back to Elastic Stack 6.0.0. Remember to keep plugin versions aligned between Elasticsearch and Kibana.',
  },
  {
    q: 'Do new features work on older Elastic versions?',
    a: 'Yes. New features ship for all Elasticsearch 6.0.0+ and Kibana 7.9.0+ versions.',
  },
  {
    q: 'Why is the free Elasticsearch plugin under GPLv3?',
    a: 'If your commercial product relies on an open source security plugin, keeping it well maintained protects your business too. When GPLv3 does not fit your product, pick our Commercial Embed license instead.',
  },
  {
    q: 'Does ReadonlyREST comply with Elastic License 2.0?',
    a: 'Yes, completely. We also ask all of our users to stay compliant with Elastic License 2.0.',
  },
];

/** FAQ on the download page. */
export const DOWNLOAD_FAQ: readonly FaqPair[] = [
  {
    q: 'Which Elastic stack versions are supported?',
    a: 'Elasticsearch ≥ 6.0.0 and Kibana ≥ 7.9.0 are supported on the public builds. Older Kibana builds are available to paying customers on request.',
  },
  {
    q: "What's in each download?",
    a: 'A signed plugin ZIP ready to install with elasticsearch-plugin install or kibana-plugin install, plus SHA checksums.',
  },
  {
    q: 'Do I need an activation key?',
    a: 'The Free edition does not. PRO and Enterprise features unlock with a trial activation key.',
  },
  {
    q: "Kibana and Elasticsearch versions don't match?",
    a: 'Plugin versions must match the Kibana or Elasticsearch version exactly. Use our universal Kibana plugin to decouple plugin version from Kibana version.',
  },
];

/** Homepage FAQ for JSON-LD. */
export const HOME_ALL_FAQ: readonly FaqPair[] = HOME_FAQ;
