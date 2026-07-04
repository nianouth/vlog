---
title: TypeScript 类型收窄的几种姿势
date: 2026-06-20
category: 技术
tags: [TypeScript, 前端]
description: typeof、in、instanceof、判别联合和自定义类型守卫，一文理清 TypeScript 的类型收窄。
---

# TypeScript 类型收窄的几种姿势

类型收窄（narrowing）是 TypeScript 里最常用也最容易被忽视的能力。这篇文章整理几种常见写法。

## typeof 收窄

最基础的一种，适用于原始类型：

```ts
function format(value: string | number) {
  if (typeof value === 'string') {
    return value.trim()
  }
  return value.toFixed(2)
}
```

## 判别联合

给联合类型的每个成员加一个字面量类型的公共字段，是处理复杂状态最推荐的方式：

```ts
type State =
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; message: string }

function render(state: State) {
  switch (state.status) {
    case 'loading':
      return '加载中…'
    case 'success':
      return state.data.join(', ')
    case 'error':
      return `出错了：${state.message}`
  }
}
```

`switch` 覆盖所有分支后，TypeScript 能推断出函数不会返回 `undefined`。

## 自定义类型守卫

当收窄逻辑需要复用时，用 `is` 谓词封装：

```ts
interface Post {
  title: string
  date: string
}

function isPost(value: unknown): value is Post {
  return (
    typeof value === 'object' &&
    value !== null &&
    'title' in value &&
    'date' in value
  )
}
```

## 小结

- 原始类型用 `typeof`，类实例用 `instanceof`
- 对象联合优先设计成判别联合，`switch` 处理最干净
- 重复的收窄逻辑抽成 `is` 类型守卫
