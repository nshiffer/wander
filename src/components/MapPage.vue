<template>
  <div id="map" class="map-container"></div>
</template>

<script>
import L from 'leaflet'
import { cityMarkers } from '@/data/cities.js'

export default {
  name: 'MapPage',
  data() {
    return {
      map: null,
      tileLayer: null,
      markerGroup: null,
    }
  },
  mounted() {
    this.initMap()
    this.addMarkers()
  },
  methods: {
    initMap() {
      this.map = L.map('map', {
        zoomControl: false,
      }).setView([37.8, -96.9], 4)

      L.control.zoom({ position: 'bottomright' }).addTo(this.map)

      this.tileLayer = L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        }
      ).addTo(this.map)
    },
    addMarkers() {
      this.markerGroup = L.featureGroup()

      const markerIcon = L.divIcon({
        className: 'custom-marker',
        html: '<div class="marker-pin"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 24],
        popupAnchor: [0, -28],
      })

      cityMarkers.forEach(marker => {
        L.marker(marker.latLng, { icon: markerIcon })
          .addTo(this.markerGroup)
          .bindPopup(
            `<a href="${marker.link}" class="popup-link">${marker.name}</a>`,
            { className: 'dark-popup' }
          )
      })

      this.markerGroup.addTo(this.map)
    },
    fitAllMarkers() {
      if (this.markerGroup) {
        this.map.fitBounds(this.markerGroup.getBounds(), { padding: [50, 50] })
      }
    },
  },
}
</script>

<style>
.map-container {
  height: 100vh;
  width: 100%;
}

.custom-marker .marker-pin {
  width: 14px;
  height: 14px;
  background: #e8a838;
  border: 3px solid #1a1e2e;
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(232, 168, 56, 0.5);
  transition: transform 0.2s, box-shadow 0.2s;
}

.custom-marker .marker-pin:hover {
  transform: scale(1.3);
  box-shadow: 0 0 20px rgba(232, 168, 56, 0.8);
}

.dark-popup .leaflet-popup-content-wrapper {
  background: #252a3a;
  color: #f0f1f4;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.dark-popup .leaflet-popup-tip {
  background: #252a3a;
}

.popup-link {
  color: #e8a838 !important;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  font-family: 'Roboto', sans-serif;
}

.popup-link:hover {
  color: #3dd6c8 !important;
}

.leaflet-control-zoom a {
  background: #252a3a !important;
  color: #f0f1f4 !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}

.leaflet-control-zoom a:hover {
  background: #2f3548 !important;
}
</style>
