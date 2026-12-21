import { useState } from 'react';
import Icon from '../Icon';
import type { IconName } from '../Icon';
import { SHOTS } from './shots.data';
import { useTablist } from './useTablist';

interface CompatCard {
  icon: IconName;
  title: string;
  text: string;
  linkText: string;
  linkHref: string;
}

const COMPAT: readonly CompatCard[] = [
  {
    icon: 'lock',
    title: 'Works with your existing identity provider',
    text: 'Connect SAML 2.0, OpenID Connect, LDAP, Active Directory, or JWT right away. Have custom auth? Plug in via reverse proxy headers or a REST microservice.',
    linkText: 'SSO examples →',
    linkHref: 'https://docs.readonlyrest.com/examples',
  },
  {
    icon: 'package',
    title: 'Compatible with Kubernetes (ECK)',
    text: "Runs smoothly with Elastic's official Elastic Cloud on Kubernetes operator, keeping cluster provisioning and version upgrades straightforward.",
    linkText: 'ReadonlyREST on ECK →',
    linkHref: 'https://docs.readonlyrest.com/eck',
  },
  {
    icon: 'cloud',
    title: 'Runs with Elastic Cloud too',
    text: 'Keep your data on the lowest Elastic Cloud tier and enforce ReadonlyREST security and multitenancy using Trusted Environments and Cross Cluster Search.',
    linkText: 'Elastic Cloud guide →',
    linkHref: 'https://docs.readonlyrest.com/examples/elastic-cloud-cluster-integration',
  },
  {
    icon: 'history',
    title: 'Runs on older and current Elastic releases',
    text: 'You do not need to upgrade a stable cluster just to get modern security features. ReadonlyREST supports Elasticsearch back to version 6.0.0 and Kibana from 7.9.0 up through the latest builds, with new features shipping across versions.',
    linkText: 'Universal builds docs →',
    linkHref: 'https://docs.readonlyrest.com/universal-builds',
  },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const shot = SHOTS[active];
  const { register, onKeyDown } = useTablist(SHOTS.length, 'vertical', setActive);

  return (
    <section className="band" id="product">
      <div className="rr-container">
        <div className="section-head">
          <p className="section-kicker">Inside Kibana</p>
          <h2>See how it looks for your team</h2>
          <p>ReadonlyREST runs directly inside Elasticsearch and Kibana. No extra proxy fleet to maintain, and your rules show up right in the UI.</p>
        </div>

        <div className="product-stage">
          <div className="stage-nav" role="tablist" aria-label="Product screenshots" aria-orientation="vertical">
            {SHOTS.map((s, i) => (
              <button
                key={s.id}
                ref={register(i)}
                type="button"
                className={i === active ? 'stage-btn active' : 'stage-btn'}
                id={`tab-shot-${s.id}`}
                role="tab"
                aria-selected={i === active}
                aria-controls="panel-stage"
                tabIndex={i === active ? 0 : -1}
                onClick={() => { setActive(i); }}
                onKeyDown={(e) => { onKeyDown(e, i); }}
              >
                <span className="stage-btn-title">{s.title}</span>
                <span className="stage-btn-desc">{s.desc}</span>
              </button>
            ))}
          </div>

          <div className="stage-frame" id="panel-stage" role="tabpanel" aria-labelledby={`tab-shot-${shot.id}`}>
            <div className="stage-chrome">
              <div className="stage-chrome-left">
                <span className="chrome-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </span>
                <span>{shot.label}</span>
              </div>
              <span>{shot.tag}</span>
            </div>

            <div className="stage-viewport">
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="stage-caption">
              <p>{shot.caption}</p>
              <a href={shot.linkHref} className="doc-link" target="_blank" rel="noopener noreferrer">{shot.linkText}</a>
            </div>
          </div>
        </div>

        <div className="compat-grid">
          {COMPAT.map((c) => (
            <div key={c.title} className="compat-card">
              <div className="compat-icon" aria-hidden="true">
                <Icon name={c.icon} size={18} strokeWidth={2} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a href={c.linkHref} className="doc-link" target="_blank" rel="noopener noreferrer">{c.linkText}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
