<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { onMounted, ref, watch } from 'vue'

// ==================== Giscus 配置 ====================
// 1. 确保你的博客仓库是 GitHub 公开仓库，并开启了 Discussions
// 2. 访问 https://giscus.app/zh-CN 安装 giscus app 并生成配置
// 3. 把下面四个值替换为 giscus.app 生成的真实值
const GISCUS = {
  repo: '',        // 例如 'yourname/vlog'
  repoId: '',      // 例如 'R_kgDOxxxxxx'
  category: 'Announcements',
  categoryId: ''   // 例如 'DIC_kwDOxxxxxx'
}
// =====================================================

const { isDark } = useData()
const route = useRoute()
const container = ref<HTMLElement | null>(null)

const configured = Boolean(GISCUS.repo && GISCUS.repoId && GISCUS.categoryId)

function loadGiscus() {
  if (!configured || !container.value) return
  container.value.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', GISCUS.repo)
  script.setAttribute('data-repo-id', GISCUS.repoId)
  script.setAttribute('data-category', GISCUS.category)
  script.setAttribute('data-category-id', GISCUS.categoryId)
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-strict', '0')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-input-position', 'top')
  script.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  script.setAttribute('data-lang', 'zh-CN')
  script.setAttribute('data-loading', 'lazy')
  container.value.appendChild(script)
}

onMounted(loadGiscus)
// 切换文章时重新加载评论区
watch(() => route.path, loadGiscus)

// 跟随站点明暗主题切换 giscus 主题
watch(isDark, (dark) => {
  const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  iframe?.contentWindow?.postMessage(
    { giscus: { setConfig: { theme: dark ? 'dark' : 'light' } } },
    'https://giscus.app'
  )
})
</script>

<template>
  <div v-if="configured" ref="container" class="comments-container" />
</template>

<style scoped>
.comments-container {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}
</style>
