import { links } from '../../config/links';

export const home = {
  hero: {
    brand: 'OntoDB',
    eyebrow: '社区官网',
    headline: '本体内核嵌入的多模态语义数据库',
    support:
      '支持 12 种数据类型统一存储，一次 INSERT 自动完成 7 步写入联动，嵌入式增量推理性能较外置方案提升 100 倍。',
    primaryCta: { label: '快速开始', href: links.quickStart },
    secondaryCta: { label: '阅读文档', href: links.whatIs },
    tertiaryCta: { label: 'GitHub', href: links.productRepo },
  },
  problem: {
    id: 'problem',
    title: '为什么选择 OntoDB',
    support: '一套引擎收束多模态与推理，少拼系统、少做 ETL、少硬编码分类知识。',
    items: [
      {
        title: '数据很多，知识很少',
        body: '关系、图谱、向量、时序、推理散落多套系统，一次查询要跨库，写入后再同步。',
      },
      {
        title: '一个引擎收束全链路',
        body: '统一存储、写入即语义、内嵌 OWL 推理，分类继承可查询自动展开。',
      },
      {
        title: '面向 AI 与知识工程',
        body: 'OntoQL 覆盖关系 + 图 + 向量 + 推理，适合 RAG、知识图谱与语义应用。',
      },
    ],
  },
  capabilities: {
    id: 'product',
    title: '核心能力',
    support: '统一存储、写入即语义、内嵌推理、一种查询语法。',
    items: [
      {
        title: '12 种数据类型统一存储',
        body: '关系、文档、图、向量、时序、空间等原生一体，不必再拼多套库。',
      },
      {
        title: '写入即语义',
        body: '一次 INSERT 走完语义管线，微秒级就绪，无需事后 ETL。',
      },
      {
        title: 'OWL 推理嵌入内核',
        body: '与存储同进程、零搬运；subClassOf 查询自动展开子类。',
      },
      {
        title: 'OntoQL 统一查询',
        body: '一种语法覆盖关系 + 图 + 向量 + 推理，降低多语言切换成本。',
      },
    ],
  },
  getStarted: {
    id: 'start',
    title: '三步开始使用',
    support: '安装启动 → 连接服务 → 写下第一条 OntoQL / Ontology。',
    cta: { label: '打开快速入门', href: links.quickStart },
  },
  community: {
    id: 'community',
    title: '参与社区',
    support:
      '功能与内核 → ontodb；文档与教程 → ontodb-docs；官网体验 → ontodb-hub。',
  },
} as const;
