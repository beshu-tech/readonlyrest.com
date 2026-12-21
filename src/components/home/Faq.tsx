import type { ReactNode } from 'react';
import Icon from '../Icon';

interface FaqEntry {
  q: string;
  a: ReactNode;
}

/** Keep in step with HOME_FAQ in src/seo/faqContent.ts (plain-text mirror for JSON-LD). */
const FAQ: readonly FaqEntry[] = [
  {
    q: 'Is there a free trial?',
    a: (
      <>
        Yes, four weeks. If you need more time to finish your PoC, <a href="https://readonlyrest.com/contact">just ask</a> and we will extend it. We also help with architecture and configuration during your trial at no cost.
      </>
    ),
  },
  {
    q: 'Do I need both the Elasticsearch and Kibana plugins?',
    a: (
      <>
        If you use Kibana or want multitenancy and SSO, yes. Install the Elasticsearch plugin along with our <a href="https://docs.readonlyrest.com/universal-builds" target="_blank" rel="noopener noreferrer">universal Kibana plugin</a>, and keep their version numbers aligned.
      </>
    ),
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

export default function Faq() {
  return (
    <section className="band band-subtle" id="faq">
      <div className="rr-container">
        <div className="section-head">
          <p className="section-kicker">FAQ</p>
          <h2>Questions people usually ask</h2>
        </div>

        <div className="faq-grid">
          {FAQ.map((item, i) => (
            <details key={item.q} className="faq-item" open={i === 0}>
              <summary>
                {item.q}
                <Icon name="chevron-down" size={18} strokeWidth={2} className="faq-chevron" />
              </summary>
              <div className="faq-body">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
