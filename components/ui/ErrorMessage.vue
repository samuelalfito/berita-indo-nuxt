<template>
  <div class="bg-red-50 border border-red-200 rounded-lg p-4 my-6">
    <div class="flex items-start">
      <svg
        class="w-6 h-6 text-red-600 mt-0.5 mr-3 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <div>
        <h3 class="text-red-800 font-semibold mb-1">{{ title || 'Terjadi Kesalahan' }}</h3>
        <p class="text-red-700 text-sm">{{ message || 'Gagal memuat berita. Silakan coba lagi.' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  message?: string
}

defineProps<Props>()
</script>
