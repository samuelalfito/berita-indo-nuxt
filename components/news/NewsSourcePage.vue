<template>
  <div class="min-h-screen">
    <!-- Header Section -->
    <section class="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-12">
      <div class="container-custom">
        <div class="flex items-center space-x-4 mb-4">
          <NuxtLink
            to="/"
            class="p-2 hover:bg-blue-500/50 rounded-lg transition-colors duration-200"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </NuxtLink>
          <div>
            <h1 class="text-3xl md:text-4xl font-bold">{{ newsSource?.name }}</h1>
            <p class="text-blue-100 mt-1">{{ newsSource?.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Filter -->
    <section class="container-custom py-8">
      <CategoryFilter v-model="selectedCategory" :categories="categoryOptions" />
    </section>

    <!-- News Content -->
    <section class="container-custom pb-12">
      <!-- Loading State -->
      <LoadingSpinner v-if="pending" />

      <!-- Error State -->
      <ErrorMessage
        v-else-if="error"
        :message="error.message || 'Gagal memuat berita'"
      />

      <!-- Empty State -->
      <div
        v-else-if="!articles || articles.length === 0"
        class="text-center py-12"
      >
        <svg
          class="w-16 h-16 text-gray-400 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p class="text-gray-600">Tidak ada berita yang tersedia</p>
      </div>

      <!-- News Grid -->
      <NewsGrid v-else :articles="articles" />
    </section>
  </div>
</template>

<script setup lang="ts">
import type { NewsArticle, NewsResponse } from '~/types/news'
import { getNewsSourceBySlug } from '~/utils/newsSources'

interface Props {
  sourceSlug: string
}

const props = defineProps<Props>()

const newsSource = computed(() => getNewsSourceBySlug(props.sourceSlug))

const categoryOptions = computed(() => {
  if (!newsSource.value) return []
  return [
    { value: '', label: 'Semua' },
    ...newsSource.value.categories.map(cat => ({
      value: cat,
      label: cat.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    }))
  ]
})

const selectedCategory = ref(newsSource.value?.defaultCategory || '')

const { data, pending, error } = await useNews().useNewsData(
  props.sourceSlug,
  selectedCategory
)

const articles = computed<NewsArticle[]>(() => {
  if (!data.value?.data || !Array.isArray(data.value.data)) return []
  return data.value.data
})

useHead({
  title: `${newsSource.value?.name || 'Berita'} - Berita Indonesia`,
  meta: [
    {
      name: 'description',
      content: `Baca berita terkini dari ${newsSource.value?.name || 'sumber terpercaya'}. ${newsSource.value?.description || ''}`
    }
  ]
})
</script>
