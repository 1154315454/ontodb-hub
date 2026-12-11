# OntoHub Frontend

[OntoDB](https://github.com/jianzhuguo/ontodb) 社区官网（OntoHub）前端。纯静态站点，无后端。

设计依据见仓库根目录：

- [`docs/需求设计.md`](../docs/需求设计.md)
- [`docs/技术设计.md`](../docs/技术设计.md)

---

## 技术栈

| 项 | 选择 |
|----|------|
| 运行时 | Node.js **22**（见 `.nvmrc`） |
| 框架 | [Astro](https://astro.build) SSG |
| 语言 | TypeScript |
| 包管理 | pnpm（也可用 npm） |
| 样式 | 原生 CSS + Design Tokens |

---

## 环境准备（nvm）

本机已用 nvm 时：

```bash
cd frontend
nvm install   # 按 .nvmrc 安装/使用 Node 22
nvm use
node -v       # 期望 v22.x
```

首次安装依赖：

```bash
pnpm install
# 若提示 Ignored build scripts，执行一次：
# pnpm approve-builds --all -y
```

也可用 `npm install`（不强制 pnpm）。

---

## 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm sync:docs` | 从 `public/docs-content` 同步到 Starlight |
| `pnpm dev` | 本地开发（默认 http://localhost:4321；会先 sync:docs） |
| `pnpm build` | 构建静态产物到 `dist/` |
| `pnpm preview` | 预览构建结果 |
| `pnpm check` | Astro + TypeScript 检查 |

### 文档

- **源文件**：`public/docs-content/`（构建后原样出现在 `dist/docs-content/`）
- **站内渲染**：`pnpm sync:docs` → Starlight 页面 `/docs/`
- 代码里通过 `links.docs` / `links.docsContent` 引用（见 `src/config/links.ts`）

```bash
pnpm sync:docs
# 或：ONTODB_DOCS_PATH=/other/path pnpm sync:docs
```

- 文档首页：`/docs/`
- 原始 MD：`/docs-content/目录.md`

---

## 目录结构

```text
frontend/
├── public/                 # 静态资源（favicon 等）
├── src/
│   ├── components/
│   │   ├── layout/         # Header / Footer
│   │   ├── sections/       # 首页分区
│   │   ├── ui/             # 原子组件
│   │   └── visual/         # 主视觉
│   ├── config/
│   │   ├── links.ts        # 外链唯一来源
│   │   └── site.ts         # 站名 / SEO
│   ├── copy/zh/            # 中文文案（不用 content/，避免与 Astro Collections 冲突）
│   ├── layouts/
│   ├── pages/              # 路由（MVP：index）
│   └── styles/             # tokens / global / motion
├── .nvmrc
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

改外链只动 `src/config/links.ts`；改首页文案只动 `src/copy/zh/home.ts`。

---

## 开发约定

- **无自建后端**：无 API、登录、CMS；跳转全部外链到 GitHub / 文档仓  
- **少 Hydrate**：优先 Astro 组件与 CSS；客户端 JS 仅在确有交互时引入  
- **不引入 UI 组件库**整站皮肤；视觉走 CSS 变量（`src/styles/tokens.css`）  

---

## 构建与部署

```bash
pnpm build
```

将 `dist/` 部署到任意静态托管（GitHub Pages / Cloudflare Pages / Vercel Static）。  
若使用 GitHub Pages 子路径，在 `astro.config.mjs` 中配置 `base` 与 `site`。

---

## 相关仓库

| 仓库 | 说明 |
|------|------|
| [jianzhuguo/ontodb](https://github.com/jianzhuguo/ontodb) | 产品源码 |
| [ontodb-docs](https://github.com/1154315454/ontodb-docs) | 中文文档 |
| 本仓库 `ontodb-hub` | 社区官网 |
