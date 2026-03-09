<template>
  <div class="mb-6">
    <label class="block text-sm font-medium text-gray-700 mb-2">
      Filter Kategori
    </label>
    <div class="flex flex-wrap gap-2">
      <button
        v-for="category in categories"
        :key="category.value"
        :class="[
          'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
          modelValue === category.value
            ? 'bg-blue-600 text-white shadow-md'
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
        ]"
        @click="$emit('update:modelValue', category.value)"
      >
        {{ category.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CategoryOption } from '~/types/news'

interface Props {
  categories: CategoryOption[]
  modelValue: string
}

defineProps<Props>()
defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
