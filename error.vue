<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
    <div class="text-center max-w-md">
      <!-- Error Code -->
      <div class="text-9xl font-bold text-blue-600 mb-4">
        {{ error?.statusCode || '?' }}
      </div>

      <!-- Message -->
      <h1 class="text-2xl font-bold text-gray-900 mb-2">
        {{ error?.statusCode === 404 ? 'Halaman Tidak Ditemukan' : 'Terjadi Kesalahan' }}
      </h1>
      <p class="text-gray-600 mb-8">
        {{ error?.message || 'Maaf, terjadi kesalahan yang tidak terduga.' }}
      </p>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <NuxtLink
          to="/"
          class="btn-primary"
        >
          Kembali ke Beranda
        </NuxtLink>
        <button
          class="btn-secondary"
          @click="handleError"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })
</script>
