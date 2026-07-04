<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed, onMounted, ref } from 'vue'
import { data as posts } from '../posts.data'

const activeTag = ref('')

const tagCounts = computed(() => {
  const map = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(map.entries()).sort((a, b) => b[1] - a[1])
})

const filtered = computed(() =>
  activeTag.value ? posts.filter((p) => p.tags.includes(activeTag.value)) : []
)

function toggle(tag: string) {
  activeTag.value = activeTag.value === tag ? '' : tag
  const url = new URL(location.href)
  if (activeTag.value) {
    url.searchParams.set('tag', activeTag.value)
  } else {
    url.searchParams.delete('tag')
  }
  history.replaceState(null, '', url)
}

onMounted(() => {
  const tag = new URLSearchParams(location.search).get('tag')
  if (tag) activeTag.value = tag
})
</script>

<template>
  <div class="tag-page">
    <div class="tag-cloud">
      <button
        v-for="[tag, count] in tagCounts"
        :key="tag"
        class="tag-btn"
        :class="{ active: tag === activeTag }"
        @click="toggle(tag)"
      >
        {{ tag }}<sup>{{ count }}</sup>
      </button>
    </div>

    <div v-if="activeTag" class="tag-result">
      <h2 class="result-title"># {{ activeTag }}</h2>
      <ul class="result-list">
        <li v-for="post in filtered" :key="post.url">
          <a class="result-item" :href="withBase(post.url)">
            <span class="result-date">{{ post.date.string }}</span>
            <span class="result-name">{{ post.title }}</span>
          </a>
        </li>
      </ul>
    </div>
    <p v-else class="tag-hint">点击标签查看相关文章</p>
  </div>
</template>

<style scoped>
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.tag-btn {
  padding: 6px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-btn sup {
  margin-left: 4px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.tag-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tag-btn.active {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.tag-btn.active sup {
  color: var(--vp-c-brand-1);
}

.tag-result {
  margin-top: 32px;
}

.result-title {
  margin: 0 0 12px;
  padding: 0;
  border: none;
  font-size: 20px;
}

.result-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.result-item {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 8px 4px;
  border-radius: 6px;
  text-decoration: none;
  transition: background-color 0.2s;
}

.result-item:hover {
  background-color: var(--vp-c-bg-soft);
}

.result-item:hover .result-name {
  color: var(--vp-c-brand-1);
}

.result-date {
  flex-shrink: 0;
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.result-name {
  color: var(--vp-c-text-1);
  transition: color 0.2s;
}

.tag-hint {
  margin-top: 32px;
  color: var(--vp-c-text-3);
}
</style>
