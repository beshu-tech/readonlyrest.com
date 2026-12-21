import YamlWindow from './YamlWindow';

export default function Configuration() {
  return (
    <section className="band" id="config">
      <div className="rr-container config-grid">
        <div className="config-copy">
          <p className="section-kicker">How you set it up</p>
          <h2>Access rules you can read in ten seconds</h2>
          <p>Each block says who gets in and what they see. To add a tenant, add a block.</p>
          <ul className="config-points">
            <li><strong>Edit in Kibana or keep it in git.</strong> Use the editor inside Kibana or the REST API, or review every change in a pull request like the rest of your code.</li>
            <li><strong>Live in seconds.</strong> Every node picks up a change without a restart.</li>
            <li><strong>Test before you ship.</strong> Impersonate any user and see exactly what they can reach.</li>
          </ul>
        </div>

        <YamlWindow />
      </div>
    </section>
  );
}
