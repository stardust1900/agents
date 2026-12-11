# Agent Hub

一个多 Agent 统一入口网站。首页以响应式网格卡片展示各 Agent 的图标、名称、分类与主要功能介绍，点击卡片在新标签页跳转到对应 Agent。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开终端提示的地址（默认 `http://localhost:5173`）。

生产构建：

```bash
npm run build
npm run preview
```

## 配置 Agent

所有卡片信息集中在 `src/data/agents.ts`，每条配置包含：

| 字段 | 说明 |
| --- | --- |
| `id` | 唯一标识 |
| `name` | 卡片标题 |
| `category` | 分类标签 |
| `description` | 主要功能介绍 |
| `url` | 跳转地址（本地开发地址或线上地址） |
| `icon` | 图标组件，来自 `src/components/icons.tsx` |
| `accent` | Tailwind 渐变色类，如 `from-indigo-500 to-violet-500` |

默认的 `http://localhost:3001` ~ `http://localhost:3007` 是占位地址。本地联调时，把 `url` 改成各 Agent 实际启动后显示的地址；部署后改成对应的线上地址即可。新增 Agent 时，在 `src/components/icons.tsx` 添加图标，再往 `agents` 数组追加一条配置，页面会自动渲染卡片与更新顶部数量。

## 已收录的 Agent

- Knowledge-QA：本地 PDF 知识库 RAG 问答，回答带页码引用
- AI Chat Assistant：可一行脚本嵌入任意网站的 AI 聊天助手
- AI Trends：定时聚合多源 AI 资讯并生成趋势报告
- Deep Research：双源检索、人工确认子问题的深度研究助手
- Content Creator：选题、大纲到成稿的内容创作流水线
- Marketing Campaign：分阶段、可人工反馈的营销策划多 Agent 系统
- After-Sales Assistant：支持订单、退款、换货流程的双语售后助手

## 技术栈

Vite 5 + React 18 + TypeScript 5 + Tailwind CSS 3.4，纯静态站点，无需后端。
