# OntoHub — OntoDB 社区官网

[OntoDB](https://github.com/jianzhuguo/ontodb) 的社区首页与站内文档入口。

OntoDB 是全球首个将 **OWL 推理引擎嵌入数据库内核** 的多模态语义数据库：12 种数据类型统一存储，OntoQL 一语法覆盖关系 / 图 / 向量 / 推理。

> **OntoHub**：介绍产品、渲染文档、连接社区的统一门户。

---

## 这个仓库是什么

| 角色 | 说明 |
|------|------|
| **官网** | OntoDB 品牌首页与产品叙事（`/`） |
| **文档站** | 站内 Starlight 文档（`/docs/`），正文来自本仓 `frontend/public/docs-content/` |
| **导航层** | 链到产品源码仓；不替代 `ontodb` / `ontodb-docs` 的职责边界 |

产品源码仍在 [jianzhuguo/ontodb](https://github.com/jianzhuguo/ontodb)；文档正文的权威维护仓是 [ontodb-docs](https://github.com/1154315454/ontodb-docs)，本仓保留一份副本并在构建时同步进站点。

---

## 快速入口

| 你想… | 去这里 |
|------|--------|
| 了解 OntoDB | 本地 `/` 或产品 [README](https://github.com/jianzhuguo/ontodb/blob/main/README.zh.md) |
| 读文档 | `/docs/01-关于/01-什么是-ontodb/`（「什么是 OntoDB」） |
| 5 分钟跑起来 | `/docs/02-开始使用/01-快速入门/` |
| 看源码 | [jianzhuguo/ontodb](https://github.com/jianzhuguo/ontodb) |
| 改文档正文 | [ontodb-docs](https://github.com/1154315454/ontodb-docs) → 同步到本仓 `docs-content` |

---

## 相关仓库

| 仓库 | 说明 |
|------|------|
| [jianzhuguo/ontodb](https://github.com/jianzhuguo/ontodb) | 产品源码、SDK、部署 |
| [ontodb-docs](https://github.com/1154315454/ontodb-docs) | 官方中文文档源 |
| **本仓库 (ontodb-hub)** | OntoHub 官网 + 站内文档渲染 |

---

## 仓库结构

```text
ontodb-hub/
├── README.md
├── docs/                            # 站点工程文档（需求 / 技术设计）
└── frontend/                        # Astro 静态站
    ├── public/docs-content/         # 产品文档 Markdown（→ dist/docs-content）
    ├── scripts/sync-docs.mjs        # 同步到 Starlight + 生成侧栏
    └── src/                         # 首页组件、配置、Starlight 覆盖
```

前端命令与约定见 [`frontend/README.md`](frontend/README.md)。  
需求与技术方案见：

- [`docs/需求设计.md`](docs/需求设计.md)
- [`docs/技术设计.md`](docs/技术设计.md)

---

## 本地开发

```bash
cd frontend
nvm use          # Node 22（见 .nvmrc）
pnpm install
pnpm dev         # http://localhost:4321（会先 sync:docs）
```

| 命令 | 说明 |
|------|------|
| `pnpm sync:docs` | 从 `public/docs-content` 生成 Starlight 内容与侧栏 |
| `pnpm build` | 产出 `dist/`（含首页、`/docs/`、原始 `/docs-content/`） |
| `pnpm preview` | 预览构建结果 |

改外链：`frontend/src/config/links.ts`  
改首页文案：`frontend/src/copy/zh/home.ts`

---

## GitHub Pages

推送到 `main` 后，Actions 会构建并部署静态站。

- 预览地址：https://1154315454.github.io/ontodb-hub/
- Workflow：[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
- 首次启用：仓库 **Settings → Pages → Source** 选 **GitHub Actions**

本地模拟 Pages 子路径构建：

```bash
cd frontend
SITE_URL=https://1154315454.github.io BASE_PATH=/ontodb-hub/ pnpm build
SITE_URL=https://1154315454.github.io BASE_PATH=/ontodb-hub/ pnpm preview
```

---

## 贡献

| 改什么 | 去哪 |
|--------|------|
| 官网页面、导航、样式、文档站壳 | 本仓库 |
| 文档正文与教程 | [ontodb-docs](https://github.com/1154315454/ontodb-docs)（再同步到本仓 `docs-content`） |
| 产品功能与内核 | [jianzhuguo/ontodb](https://github.com/jianzhuguo/ontodb) |

## License

版权与产品仓库保持一致，详见 [jianzhuguo/ontodb](https://github.com/jianzhuguo/ontodb)。
