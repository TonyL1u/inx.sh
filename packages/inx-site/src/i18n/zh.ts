export const zh = {
  lang: 'zh-CN',
  brand: '映界',
  homeLabel: 'INX 映界 首页',
  meta: {
    title: '映界 INX Connect · 自托管的多节点管理',
    description: '在每台 VPS 上装一个网关，用你自己的主控生成订阅。自托管，一条命令安装。'
  },
  nav: { steps: '快速开始', features: '功能', security: '安全', docs: '文档', install: '开始安装', github: 'GitHub', menu: '菜单', switchTo: 'English' },
  copy: { label: '复制安装命令', code: '复制代码', done: '已复制' },
  hero: {
    pill: 'Beta · 自托管',
    title: ['每一台 VPS，', '收进一个控制台。'],
    lead: '网关装在 VPS 上，订阅由你自己的主控生成。',
    docs: '阅读文档',
    github: 'GitHub'
  },
  diagram: {
    online: '3 台在线',
    sync: '每 5 分钟同步',
    controller: '主控 · :3100',
    edge: 'HTTPS · 证书固定',
    syncLabel: '从三台 VPS 的网关到 INX Connect 主控：经证书固定的 HTTPS 同步',
    subLabel: (client: string) => `从 INX Connect 主控到 ${client}：订阅链接`
  },
  steps: {
    eyebrow: '// 快速开始',
    title: '三步接入',
    items: [
      { title: '安装主控', body: '需要 Docker Engine 和 Compose 插件。', code: 'curl -fsSL https://inx.sh/connect | sudo bash' },
      { title: '安装网关并配对', body: '把打印出的配对码粘贴到控制台。', code: 'curl -fsSL https://inx.sh/bootstrap | sudo bash' },
      { title: '生成订阅', body: '勾选客户端，导入 Shadowrocket 或 v2rayN。', code: 'https://‹主控地址›/sub/‹token›' }
    ]
  },
  features: {
    eyebrow: '// 功能',
    title: '为多节点而设计',
    items: [
      { icon: 'terminal', title: '一条命令装好节点', body: '自带 VLESS + Reality 入站，配对就能用。' },
      { icon: 'rss', title: '跨机器的统一订阅', body: '多台机器的客户端合成一条订阅。' },
      { icon: 'history', title: '机器离线，订阅照常', body: '节点离线时，订阅用最后一次快照。' },
      { icon: 'globe', title: '域名与 HTTPS', body: 'acme.sh 签发证书，自动续期。' },
      { icon: 'refresh', title: '自动同步，状态清楚', body: '每 5 分钟同步一次，异常直接标出。' },
      { icon: 'database', title: '完全自托管', body: '一个 Docker 镜像，数据存在 SQLite。' }
    ]
  },
  security: {
    eyebrow: '// 安全',
    title: '凭据各归其位',
    body: '凭据留在 VPS，主控只信任配对时核对过的证书。',
    checks: ['配对码带证书指纹', '网关令牌加密存储', '订阅链接随时轮换'],
    card: {
      title: '配对校验',
      rows: [
        { step: 'TLS 握手，不发送任何数据', note: '证书 SHA-256 与配对码一致', result: '✓ 匹配' },
        { step: 'GET /v1/info', note: '节点 ID · 网关版本', result: '✓ 200' },
        { step: 'GET /v1/inbounds', note: '第一份入站快照', result: '✓ 200' }
      ],
      saved: '已保存 · 此后只信任这张证书'
    }
  },
  faq: {
    eyebrow: '// FAQ',
    title: '常见问题',
    items: [
      { q: '支持哪些协议？', a: 'VLESS、VMess、Trojan、Shadowsocks 和 Hysteria，配合 TLS 或 Reality。' },
      { q: '忘了管理员密码怎么办？', a: '在主控主机上运行 `sudo inx-connect setup-code --reset`。' },
      { q: '需要什么环境？', a: '网关要 glibc Linux、systemd 和公网 IPv4；主控要 Docker。' },
      { q: '怎么启用 HTTPS？', a: '在主控主机上运行 `sudo inx-connect domain`。' }
    ]
  },
  cta: { title: '从主控开始', body: '装好后，控制台会带你添加第一台 VPS。' },
  footer: {
    tagline: '自托管的多节点管理',
    product: '产品',
    docs: '文档',
    links: '链接',
    releases: '网关发布版本',
    language: '中文'
  },
  docs: {
    title: '文档',
    sidebar: '文档目录',
    toc: '本页内容',
    prev: '← 上一页',
    next: '下一页 →',
    edit: '在 GitHub 上编辑此页',
    groups: { start: '开始', install: '安装', use: '使用', reference: '参考' }
  },
  notFound: { title: '页面不存在', body: '这个地址没有内容。', home: '回到首页' }
};

export type Dict = typeof zh;
