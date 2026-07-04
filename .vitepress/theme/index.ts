import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import RecentPosts from './components/RecentPosts.vue'
import ArchiveList from './components/ArchiveList.vue'
import TagList from './components/TagList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('RecentPosts', RecentPosts)
    app.component('ArchiveList', ArchiveList)
    app.component('TagList', TagList)
  }
} satisfies Theme
