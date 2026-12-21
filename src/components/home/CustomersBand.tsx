const STATS: readonly string[] = [
  '2x S&P 500 top 5',
  '3x Nuclear research labs',
  '2x EU institutions',
  '2x Child safety charities',
];

export default function CustomersBand() {
  return (
    <section className="customers-band" aria-label="Customers">
      <div className="rr-container">
        <div className="customers-top">
          <div>
            <h2>Trusted in production since 2017</h2>
            <p>Used daily by nuclear research labs, telecoms, banks, EU bodies, and engineering teams worldwide.</p>
          </div>
          <div className="customer-stats">
            {STATS.map((s) => (
              <span key={s} className="stat-chip">{s}</span>
            ))}
          </div>
        </div>

        <div className="logo-banner-card">
          <img
            src="/images/customer-logos.png"
            alt="Organizations using ReadonlyREST including CERN, European Parliament, UNICEF, RingCentral, Orange, JCDecaux, Council of Europe, Fidelity Investments, Revenue Ireland, Revenu Quebec, STFC, and INFN"
            width={2000}
            height={671}
            loading="lazy"
            decoding="async"
          />
        </div>

        <p className="trademark-note">
          Logos belong to their respective owners and represent organizations we have served. Their presence does not imply endorsement, sponsorship, or affiliation.
        </p>
      </div>
    </section>
  );
}
