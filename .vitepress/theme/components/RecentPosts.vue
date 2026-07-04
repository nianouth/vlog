<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed } from 'vue'
import { data as posts } from '../posts.data'

const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 10 })

const list = computed(() => posts.slice(0, props.limit))
</script>

<template>
  <div class="recent-posts">
    <a v-for="post in list" :key="post.url" class="post-card" :href="withBase(post.url)">
      <div class="post-card-header">
        <h3 class="post-title">{{ post.title }}</h3>
        <span class="post-category">{{ post.category }}</span>
      </div>
      <p v-if="post.excerpt" class="post-excerpt">{{ post.excerpt }}</p>
      <div class="post-footer">
        <span class="post-date">{{ post.date.string }}</span>
        <span v-if="post.tags.length" class="post-tags">
          <span v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</span>
        </span>
      </div>
    </a>
  </div>
</template>

<style scoped>
.recent-posts {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;
}

.post-card {
  display: block;
  padding: 20px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
}

.post-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.post-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.post-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.post-category {
  flex-shrink: 0;
  padding: 2px 10px;
  border-radius: 12px;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
}

.post-excerpt {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
