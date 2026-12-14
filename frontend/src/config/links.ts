/** 站内路径加上 Astro `base`（本地为 `/`，Pages 为 `/ontodb-hub/`） */
function withBase(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return `${base}${path.replace(/^\//, '')}`;
}

/** 全站链接唯一来源 — 改链接只改这里 */
export const links = {
  productRepo: 'https://github.com/jianzhuguo/ontodb',
  docsRepo: 'https://github.com/1154315454/ontodb-docs',
  hubRepo: 'https://github.com/1154315454/ontodb-hub',
  home: withBase('/'),
  /** 站内文档（Starlight 渲染页） */
  docs: withBase('/docs/'),
  quickStart: withBase('/docs/02-开始使用/01-快速入门/'),
  contributing:
    'https://github.com/jianzhuguo/ontodb/blob/main/CONTRIBUTING.md',
  roadmap: withBase('/docs/01-关于/02-路线图/'),
  compare: withBase('/docs/01-关于/03-比较/'),
  whatIs: withBase('/docs/01-关于/01-什么是-ontodb/'),
  /** 原始 Markdown 静态资源（public/docs-content → dist/docs-content） */
  docsContent: withBase('/docs-content/'),
  docsContentRoot: 'public/docs-content',
} as const;
