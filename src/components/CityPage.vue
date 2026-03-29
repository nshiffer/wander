<template>
  <div class="city-page">
    <!-- Back navigation -->
    <a href="#/" class="back-link">
      <v-icon size="18">mdi-arrow-left</v-icon>
      <span>Back to Map</span>
    </a>

    <!-- Hero Section -->
    <div
      class="hero-section"
      :style="heroStyle"
    >
      <div class="hero-overlay">
        <h1 class="city-name">{{ city.name }}</h1>
      </div>
    </div>

    <!-- Content -->
    <div class="city-content" v-if="hasData">
      <v-tabs v-model="tab" class="city-tabs" color="primary" grow>
        <v-tab v-for="t in availableTabs" :key="t" :value="t">{{ t }}</v-tab>
      </v-tabs>

      <v-window v-model="tab" class="tab-window">
        <!-- General Info -->
        <v-window-item value="General Info" v-if="city.info.length">
          <div class="card-grid">
            <div
              v-for="(item, i) in city.info"
              :key="item.title"
              class="card-grid-item"
              :style="{ animationDelay: `${i * 60}ms` }"
            >
              <city-info-card
                :title="item.title"
                :content="item.content"
                :icon="item.icon"
              />
            </div>
          </div>
        </v-window-item>

        <!-- Restaurants -->
        <v-window-item value="Restaurants" v-if="city.restaurants.length">
          <div class="card-grid">
            <div
              v-for="(restaurant, i) in sortedRestaurants"
              :key="restaurant.name"
              class="card-grid-item"
              :style="{ animationDelay: `${i * 80}ms` }"
            >
              <restaurant-info-card
                :name="restaurant.name"
                :description="restaurant.description"
                :cost="restaurant.cost"
                :get="restaurant.get"
                :skip="restaurant.skip"
                :rating="restaurant.rating"
                :notes="restaurant.notes"
              />
            </div>
          </div>
        </v-window-item>
      </v-window>
    </div>

    <!-- Coming Soon State -->
    <div class="coming-soon" v-else>
      <v-icon size="80" color="primary" class="mb-4">mdi-map-marker-plus-outline</v-icon>
      <h2>Coming Soon</h2>
      <p>We haven't added details for {{ city.name }} yet. Check back later!</p>
      <v-btn variant="outlined" color="primary" href="#/">
        <v-icon start>mdi-arrow-left</v-icon>
        Back to Map
      </v-btn>
    </div>
  </div>
</template>

<script>
import { cities } from '@/data/cities.js'
import CityInfoCard from './CityInfoCard.vue'
import RestaurantInfoCard from './RestaurantInfoCard.vue'

export default {
  components: { CityInfoCard, RestaurantInfoCard },
  props: {
    slug: { type: String, required: true },
  },
  data() {
    return { tab: 'General Info' }
  },
  computed: {
    city() {
      return cities[this.slug]
    },
    hasData() {
      return this.city.info.length > 0 || this.city.restaurants.length > 0
    },
    availableTabs() {
      const tabs = []
      if (this.city.info.length) tabs.push('General Info')
      if (this.city.restaurants.length) tabs.push('Restaurants')
      return tabs
    },
    sortedRestaurants() {
      return [...this.city.restaurants].sort((a, b) => {
        const ratingA = parseFloat(a.rating.replace('/10', ''))
        const ratingB = parseFloat(b.rating.replace('/10', ''))
        return ratingB - ratingA
      })
    },
    heroStyle() {
      if (this.city.heroImage) {
        return {
          backgroundImage: `linear-gradient(to bottom, rgba(26, 30, 46, 0.3), rgba(26, 30, 46, 0.95)), url(${this.city.heroImage})`,
        }
      }
      return {
        background: 'linear-gradient(135deg, #252a3a 0%, #1a1e2e 50%, #2f3548 100%)',
      }
    },
  },
  watch: {
    slug() {
      this.tab = 'General Info'
    },
  },
}
</script>

<style scoped>
.city-page {
  min-height: 100vh;
  background-color: #1a1e2e;
}

.back-link {
  position: fixed;
  top: 20px;
  left: 20px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #f0f1f4;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 8px 16px;
  background: rgba(26, 30, 46, 0.7);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.2s;
}

.back-link:hover {
  background: rgba(37, 42, 58, 0.9);
  color: #e8a838;
}

.hero-section {
  height: 45vh;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  position: relative;
}

.hero-overlay {
  width: 100%;
  padding: 40px;
  padding-bottom: 60px;
}

.city-name {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  font-weight: 700;
  color: #f0f1f4;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.city-content {
  margin-top: -40px;
  position: relative;
  z-index: 2;
  padding: 0 24px 40px;
}

.city-tabs {
  background: rgba(37, 42, 58, 0.8);
  backdrop-filter: blur(16px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 24px;
  overflow: hidden;
}

.tab-window {
  min-height: 200px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
  padding: 8px 0;
}

.card-grid-item {
  animation: fadeInUp 0.4s ease-out both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.coming-soon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  text-align: center;
  padding: 40px;
}

.coming-soon h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: #f0f1f4;
  margin-bottom: 0.5rem;
}

.coming-soon p {
  color: #9ea3b5;
  margin-bottom: 1.5rem;
  max-width: 400px;
}

@media (max-width: 600px) {
  .city-name {
    font-size: 2rem;
  }

  .hero-section {
    height: 35vh;
  }

  .hero-overlay {
    padding: 20px;
    padding-bottom: 50px;
  }

  .city-content {
    padding: 0 12px 24px;
  }

  .card-grid {
    grid-template-columns: 1fr;
  }
}
</style>
