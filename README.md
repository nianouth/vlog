# vlog — 个人博客

基于 [VitePress](https://vitepress.dev/) 的个人博客，用 Markdown 写作，部署在 GitHub Pages 上。

## 功能

- Markdown 写作，代码高亮、目录（TOC）开箱即用
- 首页最新文章列表、按年归档、标签筛选
- 深色 / 浅色模式切换
- 本地全文搜索（Ctrl+K）
- Giscus 评论（基于 GitHub Discussions）
- SEO 友好：静态 HTML、sitemap、og 标签
- 推送到 main 分支自动部署

## 快速开始

```bash
npm install    # 安装依赖
npm run dev    # 本地开发，默认 http://localhost:5173
npm run build  # 构建，产物在 .vitepress/dist
```

## 怎么写文章

在 `posts/` 目录下新建 Markdown 文件（建议按年份分目录，如 `posts/2026/my-post.md`）：

```md
---
title: 文章标题
date: 2026-07-04
category: 技术        # 或"随笔"，随意自定义
tags: [Vue, 前端]
description: 一句话摘要，显示在首页文章卡片上
---

# 文章标题

正文……
```

保存即生效（开发模式下热更新），推送到 GitHub 后自动部署。

首页、归档、标签页会自动收录新文章，不需要改任何代码。

## 上线前要改的配置

| 位置 | 改什么 |
| --- | --- |
| `.vitepress/config.mts` | 站点标题、描述、`HOSTNAME`（真实域名）、GitHub 链接；部署到 `<user>.github.io/vlog/` 子路径时把 `BASE` 改为 `'/vlog/'` |
| `.vitepress/theme/components/Comments.vue` | 到 [giscus.app](https://giscus.app/zh-CN) 生成配置，填入 `repo` / `repoId` / `categoryId`，评论区才会显示 |
| `about.md` / `projects.md` / `links.md` | 换成你自己的介绍、项目和友链 |
| 访问统计 | 在 `config.mts` 的 `head` 中取消注释统计脚本（推荐 [Umami](https://umami.is/) 或 Google Analytics） |

## 部署到 GitHub Pages

1. 推送代码到 GitHub 仓库的 `main` 分支
2. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**
3. 之后每次推送 `main` 都会自动构建部署（工作流见 `.github/workflows/deploy.yml`）

## 目录结构

```
vlog/
├── .vitepress/
│   ├── config.mts           # 站点配置（导航、搜索、SEO 等）
│   └── theme/
│       ├── index.ts         # 主题入口
│       ├── Layout.vue       # 布局（注入文章元信息和评论区）
│       ├── style.css        # 品牌色等样式
│       ├── posts.data.ts    # 构建时扫描 posts/ 生成文章数据
│       └── components/      # 文章列表、归档、标签、评论等组件
├── posts/                   # ★ 文章都放这里
│   └── 2026/
├── public/                  # 静态资源（logo 等）
├── index.md                 # 首页
├── archives.md              # 归档页
├── tags.md                  # 标签页
├── projects.md              # 项目页
├── links.md                 # 友链页
└── about.md                 # 关于页
```

## License

MIT
