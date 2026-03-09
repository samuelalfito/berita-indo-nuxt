<template>
  <footer class="bg-gray-900 text-gray-300 mt-16">
    <div class="container-custom py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- About -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-xl">B</span>
            </div>
            <span class="text-xl font-bold text-white">Berita Indonesia</span>
          </div>
          <p class="text-sm text-gray-400">
            Portal berita Indonesia yang mengumpulkan berita dari berbagai sumber terpercaya dalam satu tempat.
          </p>
        </div>

        <!-- News Sources -->
        <div>
          <h3 class="text-white font-semibold mb-4">Sumber Berita</h3>
          <ul class="space-y-2 text-sm">
            <li v-for="source in featuredSources" :key="source.id">
              <NuxtLink
                :to="source.path"
                class="text-gray-400 hover:text-blue-400 transition-colors duration-200"
              >
                {{ source.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Links -->
        <div>
          <h3 class="text-white font-semibold mb-4">Informasi</h3>
          <ul class="space-y-2 text-sm">
            <li>
              <a href="#" class="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Kebijakan Privasi
              </a>
            </li>
            <li>
              <a href="#" class="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                Syarat & Ketentuan
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
        <p>© {{ currentYear }} Berita Indonesia. Semua berita bersumber dari media terpercaya.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { newsSources } from '~/utils/newsSources'

const featuredSources = newsSources.slice(0, 6)
const currentYear = new Date().getFullYear()
</script>
