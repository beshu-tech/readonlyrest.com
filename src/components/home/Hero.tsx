import Icon from '../Icon';
import TenantViz from './TenantViz';

const CHECKS: readonly string[] = [
  'SAML 2.0, OIDC, and LDAP',
  'Works with ECK & Elastic Cloud',
  'Direct engineer support',
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="rr-container hero-grid">
        <div>
          <h1>One Elasticsearch cluster. <span className="accent">A thousand isolated tenants.</span></h1>
          <p className="hero-sub">
            Stop spinning up a new cluster for every team or customer. ReadonlyREST adds SSO, access control down to fields and documents, and a separate Kibana space for each tenant, on the cluster you already run.
          </p>
          <div className="hero-ctas">
            <a href="https://readonlyrest.com/customer/trial" className="btn btn-primary btn-lg">
              Start 4 Week Free Trial
              <Icon name="arrow-right" size={16} strokeWidth={2.2} />
            </a>
            <a href="#quickstart" className="btn btn-secondary btn-lg">Run the Docker Demo</a>
          </div>
          <ul className="hero-checks">
            {CHECKS.map((c) => (
              <li key={c}>
                <Icon name="check" size={15} strokeWidth={2.4} />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <TenantViz />
      </div>
    </section>
  );
}
