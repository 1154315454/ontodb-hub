#!/usr/bin/env node
/**
 * 将产品文档 Markdown 同步到 Starlight 内容目录，
 * 并生成去掉序号前缀的侧栏配置。
 *
 * 默认源路径：public/docs-content（构建时原样进入 dist/docs-content）
 * 可用环境变量 ONTODB_DOCS_PATH 覆盖。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, '..');
const defaultSource = path.join(frontendRoot, 'public/docs-content');
const sourceRoot = path.resolve(process.env.ONTODB_DOCS_PATH || defaultSource);
const targetRoot = path.join(frontendRoot, 'src/content/docs/docs');
const sidebarOut = path.join(frontendRoot, 'src/config/docs-sidebar.mjs');

const SKIP_FILES = new Set(['README.md', '目录.md']);

const TOP_SECTIONS = [
  { dir: '01-关于', label: '关于 OntoDB' },
  { dir: '02-开始使用', label: '开始使用' },
  { dir: '03-概念', label: '概念' },
  { dir: '04-用户指南', label: '用户指南' },
  { dir: '05-数据导入', label: '数据导入' },
  { dir: '06-AI工具', label: 'AI 工具' },
  { dir: '07-管理指南', label: '管理指南' },
  { dir: '08-工具', label: '工具' },
  { dir: '09-集成', label: '集成' },
  { dir: '10-教程', label: '教程' },
];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith('.')) continue;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

/** 去掉用于排序的序号前缀：01-架构 → 架构 */
function stripOrderPrefix(name) {
  return name.replace(/^\d+-/, '');
}

/**
 * 与 Starlight/Astro content slug 对齐：
 * - 去掉括号、顿号等标点
 * - 空白变 -
 * - 英文字母小写（OntoDB → ontodb）
 */
function sanitizeSegment(name) {
  return name
    .replace(/\.md$/i, '')
    .replace(/\s+/g, '-')
    .replace(/%20/g, '-')
    .replace(/[()（）、，,【】\[\]{}]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

function extractTitle(content, fallback) {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm) {
    const titleLine = fm[1].match(/^title:\s*(.+)\s*$/m);
    if (titleLine) {
      return titleLine[1].trim().replace(/^["']|["']$/g, '');
    }
  }
  const h1 = content.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].replace(/[*_`]/g, '').trim();
  return fallback;
}

function stripExistingFrontmatter(content) {
  if (!content.startsWith('---')) return content;
  const end = content.indexOf('\n---', 3);
  if (end === -1) return content;
  return content.slice(end + 4).replace(/^\r?\n/, '');
}

/** Starlight 已用 frontmatter title 展示标题，去掉正文首个 H1 避免重复 */
function stripLeadingH1(content) {
  return content.replace(/^\s*#\s+.+\r?\n+/, '');
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function relToTarget(absSource) {
  const rel = path.relative(sourceRoot, absSource);
  const parts = rel.split(path.sep).map(sanitizeSegment);
  const file = parts.pop();
  return path.join(...parts, `${file}.md`);
}

function listSorted(dirAbs) {
  return fs
    .readdirSync(dirAbs, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.') && e.name !== 'index.md')
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN', { numeric: true }));
}

/** 根据已同步文件树生成侧栏（分组标签去掉序号） */
function buildSidebarItems(dirAbs, slugParts) {
  const items = [];

  for (const entry of listSorted(dirAbs)) {
    const full = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      const children = buildSidebarItems(full, [...slugParts, entry.name]);
      if (children.length === 0) continue;
      items.push({
        label: stripOrderPrefix(entry.name),
        items: children,
      });
      continue;
    }

    if (!entry.name.endsWith('.md')) continue;
    const raw = fs.readFileSync(full, 'utf8');
    const base = entry.name.replace(/\.md$/i, '');
    const fallback = stripOrderPrefix(base).replace(/-/g, ' ');
    const title = extractTitle(raw, fallback);
    // Starlight 会把英文 slug 小写化，侧栏必须与 content collection slug 一致
    const slug = ['docs', ...slugParts, base].join('/').toLowerCase();
    items.push({ label: title, slug });
  }

  return items;
}

function writeSidebarConfig() {
  const sidebar = [];

  for (const section of TOP_SECTIONS) {
    const abs = path.join(targetRoot, section.dir);
    if (!fs.existsSync(abs)) continue;
    const items = buildSidebarItems(abs, [section.dir]);
    if (items.length === 0) continue;
    sidebar.push({
      label: section.label,
      items,
    });
  }

  const body = `/** 由 scripts/sync-docs.mjs 自动生成，请勿手改 */
export const docsSidebar = ${JSON.stringify(sidebar, null, 2)};
`;
  ensureDir(path.dirname(sidebarOut));
  fs.writeFileSync(sidebarOut, body, 'utf8');
  return sidebar.length;
}

function main() {
  if (!fs.existsSync(sourceRoot)) {
    console.error(`[sync-docs] 源目录不存在: ${sourceRoot}`);
    console.error('请设置 ONTODB_DOCS_PATH，或把 ontodb-docs 放在 ../../ontodb-docs');
    process.exit(1);
  }

  if (fs.existsSync(targetRoot)) {
    fs.rmSync(targetRoot, { recursive: true, force: true });
  }
  ensureDir(targetRoot);

  const files = walk(sourceRoot).filter((f) => !SKIP_FILES.has(path.basename(f)));
  let count = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    const body = stripLeadingH1(stripExistingFrontmatter(raw));
    const fallback = stripOrderPrefix(sanitizeSegment(path.basename(file, '.md'))).replace(
      /-/g,
      ' ',
    );
    const title = extractTitle(raw, fallback);
    const outRel = relToTarget(file);
    const outAbs = path.join(targetRoot, outRel);
    ensureDir(path.dirname(outAbs));

    const doc = `---
title: ${JSON.stringify(title)}
---

${body.trim()}\n`;
    fs.writeFileSync(outAbs, doc, 'utf8');
    count += 1;
  }

  fs.writeFileSync(
    path.join(targetRoot, 'index.md'),
    `---
title: OntoDB 文档
description: OntoDB 官方中文文档
---

# OntoDB 文档

欢迎查阅 OntoDB 文档。可从左侧目录浏览，或从下面入口开始：

- [什么是 OntoDB](/docs/01-关于/01-什么是-ontodb/)
- [快速入门](/docs/02-开始使用/01-快速入门/)
- [OntoQL](/docs/03-概念/11-ontoql/)
- [OntoQL 基础](/docs/04-用户指南/05-查询与搜索/02-ontoql-基础/)

> 文档正文同步自 \`ontodb-docs\` 仓库，运行 \`pnpm sync:docs\` 可重新同步。
`,
    'utf8',
  );

  const groups = writeSidebarConfig();

  console.log(`[sync-docs] 已同步 ${count} 篇文档 → src/content/docs/docs`);
  console.log(`[sync-docs] 已生成侧栏 ${groups} 组 → src/config/docs-sidebar.mjs`);
  console.log(`[sync-docs] 源: ${sourceRoot}`);
}

main();
