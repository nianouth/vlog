import { defineConfig } from 'vitepress'

// 部署在 https://nianouth.github.io/vlog/ 子路径下；
// 如果以后绑定自定义域名，把 BASE 改回 '/'
const BASE = '/vlog/'

// 站点最终域名，用于生成 sitemap 和 og 标签
const HOSTNAME = 'https://nianouth.github.io/vlog/'

export default defineConfig({
  lang: 'zh-CN',
  title: '我的博客',
  description: '技术与生活的记录，写代码，也写日子',
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: HOSTNAME
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#3b82f6' }]
    // 接入访问统计：取消注释并填入你的统计脚本，例如 Umami：
    // ['script', { defer: '', src: 'https://analytics.example.com/script.js', 'data-website-id': '你的ID' }]
  ],

  // 为每篇文章注入 og 标签，利于社交分享和 SEO
  transformPageData(pageData) {
    const head = (pageData.frontmatter.head ??= [])
    head.push(
      ['meta', { property: 'og:title', content: pageData.title || '我的博客' }],
      ['meta', { property: 'og:description', content: pageData.description || '' }],
      ['meta', { property: 'og:type', content: pageData.relativePath.startsWith('posts/') ? 'article' : 'website' }]
    )
  },

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '归档', link: '/archives' },
      { text: '标签', link: '/tags' },
      { text: '项目', link: '/projects' },
      { text: '友链', link: '/links' },
      { text: '关于', link: '/about' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/nianouth' }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除搜索条件',
            displayDetails: '显示详细列表',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    lastUpdated: { text: '更新于' },
    notFound: {
      title: '页面不存在',
      quote: '你要找的页面走丢了。',
      linkText: '回到首页'
    },

    footer: {
      message: '用 VitePress 构建',
      copyright: `Copyright © ${new Date().getFullYear()} 我的博客`
    }
  }
})
