import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { docsSidebar } from './src/config/docs-sidebar.mjs';

// 本地默认根路径；GitHub Pages 构建时由 CI 注入 SITE_URL / BASE_PATH
// base 统一带尾斜杠，避免 import.meta.env.BASE_URL 与路径拼接丢 `/`
const site = process.env.SITE_URL || undefined;
const rawBase = process.env.BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [
    starlight({
      title: 'OntoDB 文档',
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      pagefind: false,
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/jianzhuguo/ontodb',
        },
      ],
      components: {
        ThemeSelect: './src/components/starlight/ThemeSelect.astro',
      },
      customCss: ['./src/styles/starlight.css'],
      // 侧栏由 sync-docs 生成：分组标签会去掉 01- / 02- 等序号
      sidebar: docsSidebar,
    }),
  ],
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
