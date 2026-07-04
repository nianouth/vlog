---
title: 博客重构记：从手写 Vue 到 VitePress
date: 2026-07-04
category: 技术
tags: [VitePress, Vue, 博客]
description: 为什么我把手写的 Vue 博客推倒重来，换成了 VitePress，以及新博客的写作流程。
---

# 博客重构记：从手写 Vue 到 VitePress

这是新博客的第一篇文章，记录一下这次重构的原因和结果。

## 旧博客的问题

旧版博客是用 Vue 3 手写的单页应用，看起来功能齐全，但有一个致命缺陷：**文章是硬编码在 TypeScript 源码里的**。想发一篇新文章，流程是这样的：

1. 打开 `src/stores/articles.ts`
2. 在数组里手写一个对象，正文塞进一个字符串
3. 重新构建、部署

正文没有 Markdown 支持，意味着没有代码块、没有图片、没有标题层级。对一个技术博客来说，这基本等于不能用。

## 新博客怎么写文章

现在发文章只需要在 `posts/` 目录下新建一个 Markdown 文件：

```md
---
title: 文章标题
date: 2026-07-04
category: 技术
tags: [标签一, 标签二]
description: 一句话摘要，会显示在首页列表里
---

# 文章标题

正文直接用 Markdown 写……
```

保存后本地预览，推送到 GitHub 就自动部署。代码高亮是开箱即用的：

```ts
export function greet(name: string): string {
  return `你好，${name}`
}
```

## 换来了什么

- **Markdown 写作**：代码块、图片、表格、数学公式都不在话下
- **SEO**：VitePress 是静态站点生成器，每篇文章都是独立的 HTML，搜索引擎可以直接收录
- **目录**：右侧的"本页目录"自动从标题生成
- **评论**：接入了 Giscus，评论数据存在 GitHub Discussions 里，不用自己维护后端
- **搜索**：内置的本地全文搜索，不依赖任何第三方服务

对个人博客来说，"简单、免费、可维护"比什么都重要。
