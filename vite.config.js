import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    svelte(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'],
      workbox: {
        runtimeCaching: [
          { urlPattern: /\/dialogues\/[^/]+\.mp3$/, handler: 'CacheFirst', options: { cacheName: 'lt-dialogues', expiration: { maxEntries: 60 } } },
          { urlPattern: /\/pictures\/[^/]+\.jpg$/, handler: 'CacheFirst', options: { cacheName: 'lt-pictures', expiration: { maxEntries: 7 } } }
        ]
      },
      manifest: {
        name: 'Тренажер литовської',
        short_name: 'LT',
        lang: 'uk',
        display: 'standalone',
        background_color: '#f3f2f2',
        theme_color: '#f3f2f2',
        start_url: '.',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      }
    })
  ]
});
