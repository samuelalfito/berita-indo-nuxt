<template>
  <NewsSourcePage :source-slug="source" />
</template>

<script setup lang="ts">
import { getNewsSourceBySlug } from '~/utils/newsSources'

const route = useRoute()
const source = route.params.source as string

const newsSource = getNewsSourceBySlug(source)
if (!newsSource) {
  throw createError({ statusCode: 404, message: `Sumber berita "${source}" tidak ditemukan.` })
}
</script>
