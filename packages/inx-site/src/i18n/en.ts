import type { Dict } from './zh';

export const en: Dict = {
  lang: 'en',
  brand: 'INX',
  homeLabel: 'INX home',
  meta: {
    title: 'INX Connect · self-hosted multi-node management',
    description: 'A gateway on each VPS, subscriptions from a controller you host. Self-hosted, one command to install.'
  },
  nav: { steps: 'Quick start', features: 'Features', security: 'Security', docs: 'Docs', install: 'Install', github: 'GitHub', menu: 'Menu', switchTo: '中文' },
  copy: { label: 'Copy install command', code: 'Copy code', done: 'Copied' },
  hero: {
    pill: 'Beta · self-hosted',
    title: ['Every VPS,', 'in one console.'],
    lead: 'A gateway on each VPS. Subscriptions from a controller you host.',
    docs: 'Read the docs',
    github: 'GitHub'
  },
  diagram: {
    online: '3 online',
    sync: 'syncs every 5 min',
    controller: 'controller · :3100',
    edge: 'pinned HTTPS',
    syncLabel: 'From the gateways on three VPS to the INX Connect controller: sync over pinned HTTPS',
    subLabel: (client: string) => `From the INX Connect controller to ${client}: subscription link`
  },
  steps: {
    eyebrow: '// quick start',
    title: 'Three steps',
    items: [
      { title: 'Install the controller', body: 'Needs Docker Engine with the Compose plugin.', code: 'curl -fsSL https://inx.sh/connect | sudo bash' },
      { title: 'Install a gateway and pair', body: 'Paste the pairing code it prints into the console.', code: 'curl -fsSL https://inx.sh/bootstrap | sudo bash' },
      { title: 'Build a subscription', body: 'Tick clients, then import into Shadowrocket or v2rayN.', code: 'https://‹controller›/sub/‹token›' }
    ]
  },
  features: {
    eyebrow: '// features',
    title: 'Built for many nodes',
    items: [
      { icon: 'terminal', title: 'One command per node', body: 'Comes with a VLESS + Reality inbound, ready once paired.' },
      { icon: 'rss', title: 'One subscription, many machines', body: 'Clients from several machines in a single link.' },
      { icon: 'history', title: 'Works while a node is down', body: 'Subscriptions use the last good snapshot.' },
      { icon: 'globe', title: 'Domain and HTTPS', body: 'Certificates from acme.sh, renewed automatically.' },
      { icon: 'refresh', title: 'Synced, with clear status', body: 'Every 5 minutes; problems are flagged on the machine.' },
      { icon: 'database', title: 'Fully self-hosted', body: 'One Docker image, data in SQLite.' }
    ]
  },
  security: {
    eyebrow: '// security',
    title: 'Credentials stay put',
    body: 'Credentials stay on the VPS; the controller trusts only the certificate it checked at pairing.',
    checks: ['Pairing codes carry the certificate fingerprint', 'Gateway tokens are stored encrypted', 'Subscription links can be rotated any time'],
    card: {
      title: 'pairing check',
      rows: [
        { step: 'TLS handshake, nothing sent', note: 'certificate SHA-256 matches the code', result: '✓ match' },
        { step: 'GET /v1/info', note: 'node ID · gateway version', result: '✓ 200' },
        { step: 'GET /v1/inbounds', note: 'first inbound snapshot', result: '✓ 200' }
      ],
      saved: 'saved · only this certificate is trusted from now on'
    }
  },
  faq: {
    eyebrow: '// FAQ',
    title: 'Questions',
    items: [
      { q: 'Which protocols are supported?', a: 'VLESS, VMess, Trojan, Shadowsocks and Hysteria, with TLS or Reality.' },
      { q: 'Forgot the admin password?', a: 'Run `sudo inx-connect setup-code --reset` on the controller host.' },
      { q: 'What do I need?', a: 'Gateways need glibc Linux, systemd and a public IPv4; the controller needs Docker.' },
      { q: 'How do I turn on HTTPS?', a: 'Run `sudo inx-connect domain` on the controller host.' }
    ]
  },
  cta: { title: 'Start with the controller', body: 'Once it is up, the console walks you through adding your first VPS.' },
  footer: {
    tagline: 'Self-hosted multi-node management',
    product: 'Product',
    docs: 'Docs',
    links: 'Links',
    releases: 'Gateway releases',
    language: 'English'
  },
  docs: {
    title: 'Docs',
    sidebar: 'Documentation',
    toc: 'On this page',
    prev: '← Previous',
    next: 'Next →',
    edit: 'Edit this page on GitHub',
    groups: { start: 'Start', install: 'Install', use: 'Use', reference: 'Reference' }
  },
  notFound: { title: 'Page not found', body: 'There is nothing at this address.', home: 'Back to home' }
};
