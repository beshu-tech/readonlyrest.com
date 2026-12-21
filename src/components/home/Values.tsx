const VALUES: readonly { title: string; text: string }[] = [
  {
    title: 'Simple beats clever',
    text: 'Human mistakes cause most security incidents. We keep configuration readable and predictable so you can get it working in hours, not weeks.',
  },
  {
    title: 'Fast on large clusters',
    text: 'Shaped over years in heavy banking and ad tech clusters, plus the high write rates at CERN. Low overhead is baked in from the start.',
  },
  {
    title: 'Direct engineer support',
    text: 'When you open a support ticket, the engineers who actually build ReadonlyREST reply to you. No tiered helpdesk reading from scripts.',
  },
  {
    title: 'Monthly releases since 2017',
    text: 'We ship bug fixes and improvements every month, plus out of cycle builds whenever Elastic drops a new release or security patch.',
  },
];

export default function Values() {
  return (
    <section className="band">
      <div className="rr-container">
        <div className="section-head">
          <p className="section-kicker">How we work</p>
          <h2>Built and supported by the people who write it</h2>
        </div>

        <div className="values-grid">
          {VALUES.map((v) => (
            <div key={v.title} className="value-item">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
