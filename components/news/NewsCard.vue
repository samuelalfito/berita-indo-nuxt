<template>
  <article class="card overflow-hidden h-full flex flex-col">
    <!-- Image -->
    <a
      :href="sanitizedLink"
      target="_blank"
      rel="noopener noreferrer"
      class="block aspect-video bg-gray-200 overflow-hidden"
    >
      <img
        v-if="imageUrl"
        :src="imageUrl.small"
        :srcset="`${imageUrl.small} 360w, ${imageUrl.large} 1200w`"
        sizes="(max-width: 640px) 360px, 1200px"
        :alt="sanitizedTitle"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        loading="lazy"
        @error="handleImageError"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300"
      >
        <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
          />
        </svg>
      </div>
    </a>

    <!-- Content -->
    <div class="p-4 flex-1 flex flex-col">
      <!-- Category -->
      <div v-if="article.category" class="mb-2">
        <span
          class="inline-block px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded"
        >
          {{ article.category }}
        </span>
      </div>

      <!-- Title -->
      <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-3 flex-1">
        <a
          :href="sanitizedLink"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-blue-600 transition-colors duration-200"
        >
          {{ sanitizedTitle }}
        </a>
      </h3>

      <!-- Snippet -->
      <p v-if="article.contentSnippet" class="text-sm text-gray-600 mb-3 line-clamp-2">
        {{ sanitizedSnippet }}
      </p>

      <!-- Footer -->
      <div class="flex items-center justify-between text-xs text-gray-500 mt-auto pt-3 border-t border-gray-100">
        <time v-if="article.isoDate" :datetime="article.isoDate">
          {{ formattedDate }}
        </time>
        <a
          :href="sanitizedLink"
          target="_blank"
          rel="noopener noreferrer"
          class="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
        >
          <span>Baca Selengkapnya</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { NewsArticle } from '~/types/news'
import { sanitizeText, sanitizeUrl } from '~/utils/sanitize'

interface Props {
  article: NewsArticle
}

const props = defineProps<Props>()

const sanitizedTitle = computed(() => sanitizeText(props.article.title))
const sanitizedSnippet = computed(() =>
  props.article.contentSnippet ? sanitizeText(props.article.contentSnippet) : ''
)
const sanitizedLink = computed(() => sanitizeUrl(props.article.link))

const imageError = ref(false)
const imageUrl = computed(() => {
  if (imageError.value) return null
  return props.article.image ?? null
})

const handleImageError = () => {
  imageError.value = true
}

const formattedDate = computed(() => {
  if (!props.article.isoDate) return ''

  const date = new Date(props.article.isoDate)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) {
    return `${diffMins} menit yang lalu`
  } else if (diffHours < 24) {
    return `${diffHours} jam yang lalu`
  } else if (diffDays < 7) {
    return `${diffDays} hari yang lalu`
  } else {
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
})
</script>
