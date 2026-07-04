import { createContentLoader } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: {
    time: number
    string: string
    year: string
    monthDay: string
  }
  excerpt: string
  tags: string[]
  category: string
}

declare const data: Post[]
export { data }

export default createContentLoader('posts/**/*.md', {
  excerpt: true,
  transform(raw): Post[] {
    return raw
      .map(({ url, frontmatter, excerpt }) => ({
        title: frontmatter.title ?? '无标题',
        url,
        excerpt: frontmatter.description ?? stripHtml(excerpt ?? ''),
        date: formatDate(frontmatter.date),
        tags: (frontmatter.tags ?? []) as string[],
        category: (frontmatter.category ?? '技术') as string
      }))
      .sort((a, b) => b.date.time - a.date.time)
  }
})

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim()
}

function formatDate(raw: string | Date | undefined): Post['date'] {
  const date = raw ? new Date(raw) : new Date(0)
  // frontmatter 中的 date 会被解析为 UTC，这里统一按日期字面值展示
  const year = date.getUTCFullYear()
  const month = date.getUTCMonth() + 1
  const day = date.getUTCDate()
  return {
    time: date.getTime(),
    string: `${year} 年 ${month} 月 ${day} 日`,
    year: String(year),
    monthDay: `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }
}
