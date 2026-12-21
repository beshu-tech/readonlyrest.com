import CopyButton from '../CopyButton';

interface Step {
  title: string;
  /** Text shown in the code block. */
  display: string;
  /** Single-line command placed on the clipboard. */
  copy: string;
  label: string;
}

const STEPS: readonly Step[] = [
  {
    title: '1. Build the demo container',
    display: 'docker build -t ror --rm \\\n  https://readonlyrest.com/docker-demo',
    copy: 'docker build -t ror --rm https://readonlyrest.com/docker-demo',
    label: 'Copy build command',
  },
  {
    title: '2. Start Elasticsearch and Kibana',
    display: 'docker run -p 9200:9200 -p 5601:5601 -ti --rm ror',
    copy: 'docker run -p 9200:9200 -p 5601:5601 -ti --rm ror',
    label: 'Copy run command',
  },
];

export default function Quickstart() {
  return (
    <section className="band band-subtle" id="quickstart">
      <div className="rr-container">
        <div className="quickstart-box">
          <div className="quickstart-copy">
            <p className="section-kicker">Try it locally</p>
            <h2>Run the full demo in Docker in 10 minutes</h2>
            <p>Build a single container with Elasticsearch, Kibana, and ReadonlyREST already wired up. Paste a free trial key when you want to test multitenancy and SSO live.</p>
            <div className="cred-bar">
              <span>URL: <strong>http://localhost:5601</strong></span>
              <span>User: <strong>admin</strong></span>
              <span>Pass: <strong>passwd</strong></span>
            </div>
            <div>
              <a href="https://readonlyrest.com/customer/trial" className="btn btn-primary">Get a Free Trial Key</a>
            </div>
          </div>

          <div className="cmd-stack">
            {STEPS.map((s) => (
              <div key={s.title} className="cmd-block">
                <div className="cmd-header">
                  <span className="cmd-step">{s.title}</span>
                  <CopyButton text={s.copy} label={s.label} />
                </div>
                <pre className="cmd-code">{s.display}</pre>
              </div>
            ))}

            <p className="linux-note">On Linux you may need: <code>sudo sysctl -w vm.max_map_count=300000</code></p>
          </div>
        </div>
      </div>
    </section>
  );
}
