<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-16">
      <div class="container-custom">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">
            Portal Berita Indonesia
          </h1>
          <p class="text-xl text-blue-100 mb-6">
            Akses berita dari 12 sumber terpercaya Indonesia dalam satu tempat
          </p>
          <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-blue-500/50 rounded-full text-sm">Terpercaya</span>
            <span class="px-3 py-1 bg-blue-500/50 rounded-full text-sm">Lengkap</span>
            <span class="px-3 py-1 bg-blue-500/50 rounded-full text-sm">Update</span>
          </div>
        </div>
      </div>
    </section>

    <!-- News Sources Grid -->
    <section class="container-custom py-12">
      <h2 class="text-3xl font-bold text-gray-900 mb-8">Sumber Berita</h2>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <NuxtLink
          v-for="source in newsSources"
          :key="source.id"
          :to="source.path"
          class="card p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
              <span class="text-white font-bold text-xl">{{ source.name.charAt(0) }}</span>
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-blue-600">
                {{ source.name }}
              </h3>
              <p class="text-sm text-gray-600 line-clamp-2">
                {{ source.description }}
              </p>
              <div class="mt-2 flex items-center text-xs text-gray-500">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                {{ source.categories.length }} kategori
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Features Section -->
    <section class="bg-gray-100 py-12 mt-8">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">Mengapa Berita Indonesia?</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">12 Sumber Terpercaya</h3>
            <p class="text-gray-600 text-sm">
              Akses berita dari berbagai media ternama Indonesia
            </p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">Update Real-time</h3>
            <p class="text-gray-600 text-sm">
              Dapatkan berita terkini dari berbagai sumber
            </p>
          </div>

          <div class="text-center">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <h3 class="font-semibold text-gray-900 mb-2">Berbagai Kategori</h3>
            <p class="text-gray-600 text-sm">
              Filter berita sesuai kategori favorit Anda
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { newsSources } from '~/utils/newsSources'

useHead({
  title: 'Berita Indonesia - Portal Berita Terpercaya',
  meta: [
    {
      name: 'description',
      content: 'Portal berita Indonesia yang mengumpulkan berita dari 12 sumber terpercaya dalam satu tempat. Akses berita Antara, CNN, CNBC, Republika, Tempo, dan lainnya.'
    }
  ]
})
</script>
