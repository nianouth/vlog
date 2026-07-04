<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed } from 'vue'
import { data as posts } from '../posts.data'

const byYear = computed(() => {
  const map = new Map<string, typeof posts>()
  for (const post of posts) {
    const year = post.date.year
    if (!map.has(year)) map.set(year, [])
    map.get(year)!.push(post)
  }
  return Array.from(map.entries())
})
</script>

<template>
  <div class="archive">
    <p class="archive-total">共 {{ posts.length }} 篇文章</p>
    <section v-for="[year, list] in byYear" :key="year" class="archive-year">
      <h2 class="year-title">{{ year }}</h2>
      <ul class="archive-list">
        <li v-for="post in list" :key="post.url">
          <a class="archive-item" :href="withBase(post.url)">
            <span class="archive-date">{{ post.date.monthDay }}</span>
            <span class="archive-title">{{ post.title }}</span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.archive-total {
  color: var(--vp-c-text-2);
}

.archive-year {
  margin-top: 24px;
}

.year-title {
  margin: 0 0 12px;
  padding: 0;
  border: none;
  font-size: 22px;
  font-weight: 600;
}

.archive-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.archive-item {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 8px 4px;
  border-radius: 6px;
  text-decoration: none;
  transition: background-color 0.2s;
}

.archive-item:hover {
  background-color: var(--vp-c-bg-soft);
}

.archive-item:hover .archive-title {
  color: var(--vp-c-brand-1);
}

.archive-date {
  flex-shrink: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.archive-title {
  color: var(--vp-c-text-1);
  transition: color 0.2s;
}
</style>
