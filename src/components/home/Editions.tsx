import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../Icon';
import { useTablist } from './useTablist';

interface Cta {
  label: string;
  /** Internal route (client-side link) or external URL. */
  href: string;
  internal?: boolean;
  newTab?: boolean;
  primary?: boolean;
}

interface Edition {
  tier: string;
  badge?: string;
  title: string;
  desc: string;
  features: readonly string[];
  cta: Cta;
  featured?: boolean;
}

const KIBANA_EDITIONS: readonly Edition[] = [
  {
    tier: 'Free forever',
    title: 'Free',
    desc: 'Core authentication and full ACL rules for Elasticsearch and Kibana, free forever.',
    features: [
      'File, LDAP, JWT, External, and Proxy auth',
      'Index, Document, and Field security',
      'Kibana access levels (RO, RW, Admin)',
      'TLS/SSL transport and HTTPS encryption',
    ],
    cta: { label: 'Download Free', href: '/download', internal: true },
  },
  {
    tier: 'Commercial',
    title: 'PRO',
    desc: 'Customize the Kibana interface, embed dashboards, and manage settings live.',
    features: [
      'Everything in Free',
      'Custom CSS/JS branding and hide Kibana apps',
      'Embed dashboards in iframes via JWT',
      'Shared dashboards with different data per user',
      'Custom middleware (OTP) and live settings GUI',
    ],
    cta: { label: 'Get a PRO Quote', href: 'https://readonlyrest.com/quote' },
  },
  {
    tier: 'Full platform',
    badge: 'Multitenancy + SSO',
    title: 'Enterprise',
    desc: '1,000 Kibanas in one cluster, modern SSO, Settings REST API, and direct engineer SLA.',
    features: [
      'Everything in PRO',
      'Multitenancy with live tenancy switching',
      'SAML 2.0 and OpenID Connect SSO',
      'Live Settings REST API (no restarts)',
      'Email support (SLA) with our core engineers',
    ],
    cta: { label: 'Start 4 Week Free Trial', href: 'https://readonlyrest.com/customer/trial', primary: true },
    featured: true,
  },
];

const ES_EDITIONS: readonly Edition[] = [
  {
    tier: 'Open Source (GPLv3)',
    title: 'GPLv3 Elasticsearch Plugin',
    desc: 'Open source license, good for cloud hosting and noncommercial projects.',
    features: [
      'TLS/SSL transport and HTTPS',
      'IP level access control',
      'Index, Field, and Document ACL',
      'JWT and LDAP authentication',
    ],
    cta: {
      label: 'View on GitHub',
      href: 'https://github.com/sscarduzio/elasticsearch-readonlyrest-plugin',
      newTab: true,
    },
  },
  {
    tier: 'Embed license',
    badge: 'Commercial / OEM',
    title: 'Commercial Elasticsearch Plugin',
    desc: 'Use ReadonlyREST as a component inside a proprietary, commercial solution.',
    features: [
      'Everything in Free (OSS)',
      'No GPLv3 requirements for proprietary software',
      'OEM redistribution option',
      'Compatible with ECK on Kubernetes',
    ],
    cta: { label: 'Ask About Embed Licensing', href: 'https://readonlyrest.com/contact', primary: true },
    featured: true,
  },
];

const STACKS = [
  { id: 'kibana', label: 'Elasticsearch + Kibana' },
  { id: 'es', label: 'Elasticsearch Only' },
] as const;

function CtaLink({ cta }: { cta: Cta }) {
  const className = cta.primary ? 'btn btn-primary' : 'btn btn-secondary';
  if (cta.internal) return <Link to={cta.href} className={className}>{cta.label}</Link>;
  return (
    <a href={cta.href} className={className} {...(cta.newTab ? { target: '_blank', rel: 'noopener' } : {})}>
      {cta.label}
    </a>
  );
}

function EditionCard({ edition }: { edition: Edition }) {
  return (
    <article className={edition.featured ? 'edition-card featured' : 'edition-card'}>
      <div className="edition-top">
        <span className="edition-tier">{edition.tier}</span>
        {edition.badge ? <span className="edition-badge">{edition.badge}</span> : null}
      </div>
      <h3>{edition.title}</h3>
      <p className="edition-desc">{edition.desc}</p>
      <ul className="edition-list">
        {edition.features.map((f) => (
          <li key={f}>
            <Icon name="check" size={16} strokeWidth={2.4} />
            {f}
          </li>
        ))}
      </ul>
      <CtaLink cta={edition.cta} />
    </article>
  );
}

export default function Editions() {
  const [active, setActive] = useState(0);
  const { register, onKeyDown } = useTablist(STACKS.length, 'horizontal', setActive);

  return (
    <section className="band" id="editions">
      <div className="rr-container">
        <div className="section-head">
          <p className="section-kicker">Editions</p>
          <h2>Pick what fits your stack</h2>
          <p>Start with the free plugin and move up to PRO or Enterprise when you need custom branding, multitenancy, SAML/OIDC, or SLA support.</p>
        </div>

        <div className="edition-toggle-wrap">
          <div className="segmented" role="tablist" aria-label="Deployment stack">
            {STACKS.map((s, i) => (
              <button
                key={s.id}
                ref={register(i)}
                type="button"
                className={i === active ? 'seg-btn active' : 'seg-btn'}
                id={`tab-stack-${s.id}`}
                role="tab"
                aria-selected={i === active}
                aria-controls={`stack-${s.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => { setActive(i); }}
                onKeyDown={(e) => { onKeyDown(e, i); }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div id="stack-kibana" className="editions-grid" role="tabpanel" aria-labelledby="tab-stack-kibana" hidden={active !== 0}>
          {KIBANA_EDITIONS.map((e) => <EditionCard key={e.title} edition={e} />)}
        </div>

        <div id="stack-es" className="editions-grid two-col" role="tabpanel" aria-labelledby="tab-stack-es" hidden={active !== 1}>
          {ES_EDITIONS.map((e) => <EditionCard key={e.title} edition={e} />)}
        </div>

        <div className="trial-note">
          <div className="trial-note-text">
            <Icon name="info" size={20} strokeWidth={2.1} />
            <span><strong>4 week free trial, extendable on request.</strong> Includes free architecture advice and technical help from our engineers while you evaluate.</span>
          </div>
          <a href="https://readonlyrest.com/quote" className="doc-link">Request a quote →</a>
        </div>
      </div>
    </section>
  );
}
