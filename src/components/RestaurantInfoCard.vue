<template>
  <v-card class="restaurant-card" hover>
    <div class="restaurant-header">
      <h3 class="restaurant-name">{{ name }}</h3>
      <div class="restaurant-rating">
        <v-icon size="16" color="primary">mdi-star</v-icon>
        <span>{{ rating }}</span>
      </div>
    </div>

    <p class="restaurant-description">{{ description }}</p>

    <div class="restaurant-cost">
      <span
        v-for="i in 4"
        :key="i"
        class="dollar"
        :class="{ active: i <= cost }"
      >$</span>
    </div>

    <div class="restaurant-menu" v-if="get.length || skip.length">
      <div class="menu-section" v-if="get.length && get.some(g => g)">
        <span class="menu-label">Get</span>
        <div class="chip-row">
          <span v-for="item in get" :key="item" class="chip chip-get" v-if="item">{{ item }}</span>
        </div>
      </div>
      <div class="menu-section" v-if="skip.length && skip.some(s => s)">
        <span class="menu-label">Skip</span>
        <div class="chip-row">
          <span v-for="item in skip" :key="item" class="chip chip-skip" v-if="item">{{ item }}</span>
        </div>
      </div>
    </div>

    <div class="restaurant-notes" v-if="notes">
      <v-icon size="14" class="mr-1">mdi-information-outline</v-icon>
      {{ notes }}
    </div>
  </v-card>
</template>

<script>
export default {
  props: {
    name: String,
    description: String,
    cost: Number,
    get: Array,
    skip: Array,
    rating: String,
    notes: String,
  },
}
</script>

<style scoped>
.restaurant-card {
  background: #252a3a;
  color: #f0f1f4;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.restaurant-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.restaurant-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.restaurant-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  font-weight: 700;
  color: #f0f1f4;
}

.restaurant-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
  color: #e8a838;
  font-size: 0.95rem;
}

.restaurant-description {
  color: #9ea3b5;
  font-size: 0.9rem;
  font-style: italic;
  margin-bottom: 12px;
}

.restaurant-cost {
  margin-bottom: 14px;
  font-size: 1.1rem;
  letter-spacing: 2px;
}

.dollar {
  color: rgba(255, 255, 255, 0.15);
  font-weight: 700;
}

.dollar.active {
  color: #4caf80;
}

.restaurant-menu {
  margin-bottom: 14px;
}

.menu-section {
  margin-bottom: 8px;
}

.menu-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #9ea3b5;
  margin-bottom: 6px;
  display: block;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  font-size: 0.8rem;
  padding: 4px 10px;
  border-radius: 14px;
  font-weight: 500;
}

.chip-get {
  background: rgba(76, 175, 128, 0.12);
  color: #4caf80;
  border: 1px solid rgba(76, 175, 128, 0.3);
}

.chip-skip {
  background: rgba(224, 108, 117, 0.12);
  color: #e06c75;
  border: 1px solid rgba(224, 108, 117, 0.3);
}

.restaurant-notes {
  font-size: 0.85rem;
  color: #9ea3b5;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: flex-start;
}
</style>
