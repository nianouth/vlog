<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'

const { frontmatter } = useData()

const dateText = computed(() => {
  const raw = frontmatter.value.date
  if (!raw) return ''
  const d = new Date(raw)
  return `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`
})

const tags = computed<string[]>(() => frontmatter.value.tags ?? [])
const category = computed<string>(() => frontmatter.value.category ?? '技术')
</script>

<template>
  <div class="post-meta">
    <span v-if="dateText" class="meta-item">{{ dateText }}</span>
    <span class="meta-item category">{{ category }}</span>
    <span v-if="tags.length" class="meta-tags">
      <a
        v-for="tag in tags"
        :key="tag"
        class="tag"
        :href="withBase(`/tags?tag=${encodeURIComponent(tag)}`)"
      >#{{ tag }}</a>
    </span>
  </div>
</template>

<style scoped>
.post-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.category {
  padding: 2px 10px;
  border-radius: 12px;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
}

.meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  color: var(--vp-c-text-2);
  transition: color 0.2s;
}

.tag:hover {
  color: var(--vp-c-brand-1);
}
</style>
