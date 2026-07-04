<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { computed } from 'vue'
import PostMeta from './components/PostMeta.vue'
import Comments from './components/Comments.vue'

const { page, frontmatter } = useData()

const isPost = computed(
  () => page.value.relativePath.startsWith('posts/') && frontmatter.value.comments !== false
)
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <PostMeta v-if="isPost" />
    </template>
    <template #doc-after>
      <Comments v-if="isPost" />
    </template>
  </DefaultTheme.Layout>
</template>
