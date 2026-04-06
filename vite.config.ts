import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png'], 
      manifest: {
        id: '/my-buy-list/', // Identifiant unique 2026
        name: 'My Buy List',
        short_name: 'BuyList',
        description: 'Ma liste de courses intelligente et offline',
        theme_color: '#011b24',      // Ton bleu nuit exact (rgb(1, 27, 36))
        background_color: '#011b24', // Splash screen coordonné
        display: 'standalone',
        orientation: 'portrait',     // Verrouille en portrait pour une expérience mobile
        icons: [
          {
            src: 'favicon.png', 
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any' 
          },
          {
            src: 'favicon.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable' // Permet d'adapter l'icône aux formes d'Android
          }
        ]
      },
      workbox: {
        // Garantit que tout ton contenu statique est disponible hors ligne
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          }
        ]
      }
    })
  ],
})
