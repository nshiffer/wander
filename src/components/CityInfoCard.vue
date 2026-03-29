<template>
  <v-card class="city-info-card" :class="`accent-${severity}`" hover>
    <v-row no-gutters align="center">
      <v-col cols="3" class="icon-container">
        <div class="icon-circle" :class="`bg-${severity}`">
          <v-icon>{{ icon }}</v-icon>
        </div>
      </v-col>
      <v-col cols="9" class="info-container">
        <div class="card-title">{{ title }}</div>
        <div class="card-value" :class="`text-${severity}`">
          <template v-if="isTemperature">{{ formatTemperature(content) }}</template>
          <template v-else-if="isCost">{{ formatCost(content) }}</template>
          <template v-else>{{ content }}</template>
        </div>
      </v-col>
    </v-row>
  </v-card>
</template>

<script>
export default {
  props: {
    title: String,
    content: [String, Number],
    icon: String,
  },
  computed: {
    isTemperature() {
      return this.title.toLowerCase().includes('temperature')
    },
    isCost() {
      return this.title.toLowerCase().includes('cost')
    },
    severity() {
      if (this.isTemperature) return this.getTemperatureSeverity(this.content)
      if (this.isCost) return this.getCostSeverity(this.content)

      const str = String(this.content)
      if (str.includes('/')) {
        const rating = parseFloat(str.split('/')[0])
        if (rating >= 7) return 'good'
        if (rating >= 4) return 'moderate'
        return 'poor'
      }

      if (str === 'High') return 'good'
      if (str === 'Moderate') return 'moderate'
      return 'poor'
    },
  },
  methods: {
    formatTemperature(value) {
      return `${value}°F`
    },
    formatCost(value) {
      return '$'.repeat(value)
    },
    getTemperatureSeverity(temperature) {
      if (temperature >= 80) return 'poor'
      if (temperature >= 60) return 'good'
      if (temperature >= 40) return 'moderate'
      return 'poor'
    },
    getCostSeverity(cost) {
      if (cost >= 4) return 'poor'
      if (cost >= 2) return 'moderate'
      return 'good'
    },
  },
}
</script>

<style scoped>
.city-info-card {
  background: #252a3a;
  color: #f0f1f4;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border-left: 3px solid transparent;
}

.city-info-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.accent-good {
  border-left-color: #4caf80;
}

.accent-moderate {
  border-left-color: #e8a838;
}

.accent-poor {
  border-left-color: #e06c75;
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bg-good {
  background: rgba(76, 175, 128, 0.15);
  color: #4caf80;
}

.bg-moderate {
  background: rgba(232, 168, 56, 0.15);
  color: #e8a838;
}

.bg-poor {
  background: rgba(224, 108, 117, 0.15);
  color: #e06c75;
}

.card-title {
  font-size: 0.8rem;
  font-weight: 500;
  color: #9ea3b5;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.card-value {
  font-size: 1.25rem;
  font-weight: 700;
}

.text-good {
  color: #4caf80;
}

.text-moderate {
  color: #e8a838;
}

.text-poor {
  color: #e06c75;
}

@media (max-width: 600px) {
  .icon-circle {
    width: 40px;
    height: 40px;
  }

  .icon-circle .v-icon {
    font-size: 1.25rem;
  }
}
</style>
