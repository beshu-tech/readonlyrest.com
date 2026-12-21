import { QUOTES } from './quotes.data';

export default function Quotes() {
  return (
    <section className="band band-subtle">
      <div className="rr-container">
        <div className="section-head">
          <p className="section-kicker">From real deployments</p>
          <h2>What engineers say after rolling it out</h2>
        </div>

        <div className="quotes-grid">
          {QUOTES.map((q) => (
            <article key={q.name} className="quote-card">
              <blockquote>{`“${q.quote}”`}</blockquote>
              <div className="quote-author">
                <img
                  className="author-photo"
                  src={q.avatar}
                  alt={q.name}
                  width={264}
                  height={264}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <div className="author-name">{q.name}</div>
                  <div className="author-role">{q.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
