<template>
  <div class="home-container">
    <!-- Full-width Map -->
    <MapPage ref="mapRef" />

    <!-- Floating Brand Panel -->
    <div class="brand-panel">
      <h1 class="brand-title">Wander</h1>
      <p class="brand-description">
        Each pin marks a destination we've explored. Click on any pin to discover our favorites in each city.
      </p>
    </div>

    <!-- Floating Action Buttons -->
    <div class="fab-container">
      <v-btn
        icon
        size="small"
        class="map-fab"
        color="primary"
        @click="gotoRandomLocation"
      >
        <v-icon>mdi-shuffle-variant</v-icon>
        <v-tooltip activator="parent" location="start">Random city</v-tooltip>
      </v-btn>

      <v-btn
        icon
        size="small"
        class="map-fab"
        color="secondary"
        @click="showAllLocations"
      >
        <v-icon>mdi-map-marker-multiple</v-icon>
        <v-tooltip activator="parent" location="start">Show all</v-tooltip>
      </v-btn>
    </div>

    <!-- Footer -->
    <div class="overlay-footer">
      <span>&copy; {{ new Date().getFullYear() }} Wander</span>
    </div>
  </div>
</template>

<script>
import MapPage from './MapPage.vue'
import { cityMarkers } from '@/data/cities.js'

export default {
  components: { MapPage },
  methods: {
    gotoRandomLocation() {
      const random = cityMarkers[Math.floor(Math.random() * cityMarkers.length)]
      window.location.hash = random.link.replace('/#', '#')
    },
    showAllLocations() {
      this.$refs.mapRef.fitAllMarkers()
    },
  },
}
</script>

<style scoped>
.home-container {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background-color: #1a1e2e;
}

.brand-panel {
  position: absolute;
  top: 10vh;
  left: 5vw;
  max-width: 380px;
  padding: 28px;
  background: rgba(26, 30, 46, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 5;
  animation: fadeInUp 0.6s ease-out;
}

.brand-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: #e8a838;
  margin-bottom: 0.5rem;
  line-height: 1.1;
}

.brand-description {
  color: #9ea3b5;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
}

.fab-container {
  position: absolute;
  right: 20px;
  bottom: 100px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.map-fab {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3) !important;
  transition: transform 0.2s, box-shadow 0.2s !important;
}

.map-fab:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4) !important;
}

.overlay-footer {
  position: absolute;
  bottom: 0;
  width: 100%;
  text-align: center;
  padding: 12px;
  z-index: 5;
  color: #9ea3b5;
  font-size: 0.8rem;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 600px) {
  .brand-panel {
    left: 3vw;
    right: 3vw;
    max-width: none;
    top: 6vh;
    padding: 20px;
  }

  .brand-title {
    font-size: 2rem;
  }

  .fab-container {
    right: 12px;
    bottom: 80px;
  }
}
</style>
