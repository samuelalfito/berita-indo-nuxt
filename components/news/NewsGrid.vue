<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <NewsCard
      v-for="(article, index) in articles"
      :key="`${article.link}-${index}`"
      :article="article"
    />
  </div>
</template>

<script setup lang="ts">
import type { NewsArticle } from '~/types/news'

interface Props {
  articles: NewsArticle[]
}

defineProps<Props>()
</script>
