<template>
  <v-app>
    <v-main>
      <Home v-if="isHome" />
      <CityPage v-else-if="citySlug" :slug="citySlug" :key="citySlug" />
      <div v-else class="not-found">
        <div class="not-found-content">
          <v-icon size="64" color="primary" class="mb-4">mdi-map-marker-question</v-icon>
          <h1>Page not found</h1>
          <p>This destination doesn't exist yet.</p>
          <v-btn variant="outlined" color="primary" href="#/">
            <v-icon start>mdi-arrow-left</v-icon>
            Back to Map
          </v-btn>
        </div>
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import Home from './components/Home.vue'
import CityPage from './components/CityPage.vue'
import { cities } from './data/cities.js'

const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})

const slug = computed(() => {
  const hash = currentPath.value.slice(1) || '/'
  return hash === '/' ? null : hash.replace(/^\//, '')
})

const isHome = computed(() => slug.value === null)

const citySlug = computed(() => {
  if (!slug.value) return null
  return cities[slug.value] ? slug.value : null
})
</script>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  text-align: center;
}

.not-found-content h1 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: #f0f1f4;
  margin-bottom: 0.5rem;
}

.not-found-content p {
  color: #9ea3b5;
  margin-bottom: 1.5rem;
}
</style>
