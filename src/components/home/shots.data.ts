export interface Shot {
  id: string;
  /** Tab button title and description. */
  title: string;
  desc: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  tag: string;
  caption: string;
  linkText: string;
  linkHref: string;
}

export const SHOTS: readonly Shot[] = [
  {
    id: 'sso',
    title: 'SSO login and tenancy switcher',
    desc: 'Users sign in with SAML, OIDC, or LDAP and switch workspaces from the top bar.',
    src: '/images/hero-product-screens.png',
    width: 2000,
    height: 1286,
    alt: 'ReadonlyREST Enterprise login screen with SAML 2.0, OpenID Connect, and Kibana tenancy switcher menu',
    label: 'Kibana | ReadonlyREST Enterprise',
    tag: 'SSO login and tenancy menu',
    caption: 'Run 1,000+ isolated Kibana tenancies on a single cluster. Map groups from LDAP, SAML, or OIDC and share read only indices across teams whenever it makes sense.',
    linkText: 'Multitenancy guide →',
    linkHref: 'https://docs.readonlyrest.com/examples/multitenancy_guide',
  },
  {
    id: 'editor',
    title: 'Live YAML editor in Kibana',
    desc: 'Update rules in the browser or via REST API. Every node reloads in seconds.',
    src: '/images/reboot-less-settings.png',
    width: 1280,
    height: 960,
    alt: 'ReadonlyREST YAML settings editor inside Kibana',
    label: 'Kibana | Security Settings Editor',
    tag: 'Live reload',
    caption: 'Add a user, update an index pattern, or tweak an LDAP connector right in the Kibana editor or through the REST API. Every Elasticsearch node picks up the change in seconds.',
    linkText: 'Settings GUI and API docs →',
    linkHref: 'https://docs.readonlyrest.com/kibana/readonlyrest-api',
  },
  {
    id: 'hide',
    title: 'Hide apps per user or group',
    desc: 'Show auditors only Dashboards and keep Dev Tools reserved for ops.',
    src: '/images/hide-kibana-apps.png',
    width: 2000,
    height: 1294,
    alt: 'Simplified Kibana sidebar and home screen with unused apps hidden by ReadonlyREST',
    label: 'Kibana | App Visibility',
    tag: 'Clean workspace',
    caption: 'Sales does not need Dev Tools or Machine Learning, and auditors usually just want Dashboards. Hide any Kibana app per user or group so people land on a clean workspace.',
    linkText: 'Hide Kibana apps docs →',
    linkHref: 'https://docs.readonlyrest.com/kibana#hiding-kibana-apps',
  },
  {
    id: 'brand',
    title: 'Custom CSS and JS branding',
    desc: 'Match Kibana to your company colors without patching source files on upgrades.',
    src: '/images/kibana-tweaked-css.png',
    width: 2000,
    height: 1468,
    alt: 'Kibana interface styled with custom company CSS branding loaded dynamically by ReadonlyREST',
    label: 'Kibana | Custom Branding',
    tag: 'Dynamic CSS & JS',
    caption: 'Load your own CSS stylesheet and JavaScript into every Kibana page cleanly. No patching Kibana source files every time you upgrade.',
    linkText: 'Kibana UI tweaking docs →',
    linkHref: 'https://docs.readonlyrest.com/kibana#kibana-ui-tweaking',
  },
  {
    id: 'audit',
    title: 'Audit logs and offsite shipping',
    desc: 'Track logins and expensive queries per user, or ship logs to a remote cluster.',
    src: '/images/kibana-audit-monitoring.png',
    width: 2000,
    height: 1407,
    alt: 'ReadonlyREST Audit dashboard and query monitoring in Kibana',
    label: 'Kibana | Audit & Monitoring',
    tag: 'Per user logs',
    caption: 'Track logins, failed attempts, and resource heavy queries per user. For stricter compliance setups, ship audit logs straight to a dedicated remote Elasticsearch cluster.',
    linkText: 'Audit logs docs →',
    linkHref: 'https://docs.readonlyrest.com/kibana#audit-log',
  },
  {
    id: 'impersonate',
    title: 'User impersonation and testing',
    desc: 'Mock LDAP or SAML users in the UI to verify rules before rolling them out.',
    src: '/images/testable-acl.png',
    width: 2000,
    height: 1500,
    alt: 'ReadonlyREST Impersonation GUI showing mock LDAP and external auth users',
    label: 'Kibana | User Impersonation',
    tag: 'Test ACLs',
    caption: 'Impersonate any user or add mock LDAP and SAML users right inside the GUI. Automate rule verification in CI with simple HTTP headers instead of standing up dummy auth servers.',
    linkText: 'Impersonation docs →',
    linkHref: 'https://docs.readonlyrest.com/kibana/impersonation',
  },
];
