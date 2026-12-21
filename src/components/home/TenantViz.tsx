import type { CSSProperties, ReactNode } from 'react';
import Icon from '../Icon';

type CssVars = CSSProperties & Record<`--${string}`, string>;

const SILOS: readonly { team: string; usage: readonly [string, string, string] }[] = [
  { team: 'Team 1', usage: ['22%', '14%', '18%'] },
  { team: 'Team 2', usage: ['12%', '9%', '15%'] },
  { team: 'Team 3', usage: ['8%', '6%', '5%'] },
  { team: 'Team 4', usage: ['17%', '20%', '11%'] },
];

const NODE_LOAD: readonly string[] = ['74%', '68%', '79%', '71%'];

const bars = (rects: readonly [number, number, number, number][]) =>
  rects.map(([x, y, w, h]) => <rect key={`${String(x)}-${String(y)}`} x={x} y={y} width={w} height={h} rx="1.5" />);

const TENANTS: readonly { team: string; users: string; color: string; chart: ReactNode }[] = [
  {
    team: 'Team 1',
    users: '240 users',
    color: '#0b847b',
    chart: bars([[8, 28, 9, 12], [22, 20, 9, 20], [36, 25, 9, 15], [50, 12, 9, 28], [64, 18, 9, 22], [78, 8, 9, 32]]),
  },
  {
    team: 'Team 2',
    users: '85 users',
    color: '#4f46e5',
    chart: (
      <path
        d="M8 34 L24 26 L40 30 L56 16 L72 20 L92 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    team: 'Team 3',
    users: 'read only',
    color: '#d97706',
    chart: (
      <>
        <rect x="8" y="9" width="84" height="6" rx="3" />
        <rect x="8" y="20" width="58" height="6" rx="3" />
        <rect x="8" y="31" width="70" height="6" rx="3" />
      </>
    ),
  },
  {
    team: 'Team 4',
    users: '130 users',
    color: '#db2777',
    chart: bars([[8, 10, 9, 30], [22, 16, 9, 24], [36, 13, 9, 27], [50, 26, 9, 14], [64, 22, 9, 18], [78, 30, 9, 10]]),
  },
];

const load = (u: string): CssVars => ({ '--u': u });
const tint = (c: string): CssVars => ({ '--tv-c': c });

/** Before and after diagram: one Elasticsearch cluster per team versus one shared cluster. */
export default function TenantViz() {
  return (
    <figure
      className="tenant-viz"
      aria-label="Before: four teams, each with its own Elasticsearch cluster of three nodes and its own Kibana. That is 12 nodes and 4 Kibana instances, mostly idle. After, with ReadonlyREST: one cluster of four busy nodes and one Kibana holds all four teams as isolated tenants."
    >
      <div className="tv-before">
        <p className="tv-label"><span className="tv-tag">Before</span> A separate cluster for every team</p>
        <ul className="tv-silos">
          {SILOS.map((s) => (
            <li key={s.team} className="tv-silo">
              <strong>{s.team}</strong>
              {s.usage.map((u, i) => (
                <span key={`${s.team}-${String(i)}`} className="tv-node" style={load(u)}><i></i></span>
              ))}
              <span className="tv-kbn">Kibana</span>
            </li>
          ))}
        </ul>
        <p className="tv-cost"><strong>12 nodes, 4 Kibana instances, 4 upgrades.</strong> Most of it sits idle.</p>
      </div>
      <Icon name="arrow-down" size={22} strokeWidth={2.4} className="tv-arrow" />
      <p className="tv-label"><span className="tv-tag tv-tag-after">After</span> One cluster, every team inside it</p>
      <div className="tv-cluster">
        <div className="tv-cluster-head">
          <Icon name="database" size={24} strokeWidth={1.8} />
          <strong>1 Elasticsearch cluster</strong>
          <span>4 nodes, 1 Kibana, 1 upgrade</span>
        </div>
        <ul className="tv-tenants">
          {TENANTS.map((t) => (
            <li key={t.team} className="tv-tenant" style={tint(t.color)}>
              <span className="tv-name">{t.team}</span>
              <span className="tv-users">{t.users}</span>
              <svg className="tv-dash" viewBox="0 0 100 46" fill="currentColor" aria-hidden="true">{t.chart}</svg>
            </li>
          ))}
        </ul>
        <div className="tv-nodes" aria-hidden="true">
          {NODE_LOAD.map((u) => (
            <span key={u} className="tv-node" style={load(u)}><i></i></span>
          ))}
          <span className="tv-kbn">Kibana</span>
        </div>
      </div>
      <figcaption className="tv-caption">
        <Icon name="lock" size={16} strokeWidth={2.2} />
        Each tenant sees only its own users, data and Kibana space. It works the same for 4 teams or 1,000.
      </figcaption>
    </figure>
  );
}
