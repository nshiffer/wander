/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'wanderDark',
    themes: {
      wanderDark: {
        dark: true,
        colors: {
          background: '#1a1e2e',
          surface: '#252a3a',
          'surface-variant': '#2f3548',
          primary: '#e8a838',
          secondary: '#3dd6c8',
          error: '#e06c75',
          success: '#4caf80',
          'on-background': '#f0f1f4',
          'on-surface': '#f0f1f4',
        },
      },
    },
  },
})
