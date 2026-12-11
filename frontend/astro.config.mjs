import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { docsSidebar } from './src/config/docs-sidebar.mjs';

// https://astro.build/config
export default defineConfig({
  // 正式域名确定后填写，例如 https://ontodb.org
  // site: 'https://example.com',
  // 若部署到 GitHub Pages 子路径，取消注释并修改：
  // base: '/ontodb-hub/',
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
