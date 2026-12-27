import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const isNative = mode === 'capacitor';

  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(!isNative
        ? [
            VitePWA({
              registerType: 'autoUpdate',
              includeAssets: [
                'favicon.svg',
                'icons/apple-touch-icon.png',
                'icons/icon-192.png',
                'icons/icon-512.png',
              ],
              manifest: {
                id: '/',
                name: 'Çizim Arkadaşım',
                short_name: 'Çizim',
                description: '5-7 yaş çocuklar için adım adım kağıda çizim rehberi',
                lang: 'tr',
                start_url: '/',
                scope: '/',
                display: 'standalone',
                orientation: 'portrait',
                categories: ['education', 'kids'],
                theme_color: '#FFF8EC',
                background_color: '#FFF8EC',
                icons: [
                  {
                    src: '/icons/icon-192.png',
                    sizes: '192x192',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/icons/icon-512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: '/icons/icon-512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
              workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
              },
            }),
          ]
        : []),
    ],
  };
});
