import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { VitePWA } from 'vite-plugin-pwa';

// mode 'https' はスマホ実機確認用(npm run dev:phone)。Wake Lock APIはsecure context必須のため
export default defineConfig(({ mode }) => ({
  // GitHub Pages は /リポジトリ名/ 配下で公開されるため(Actions上のビルドのみ)
  base: process.env.GITHUB_ACTIONS ? '/lets-homework-app/' : '/',
  server: {
    port: Number(process.env.PORT) || 5173,
  },
  plugins: [
    ...(mode === 'https' ? [basicSsl()] : []),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'しゅくだいクエスト',
        short_name: 'しゅくクエ',
        description: 'しゅくだいをやってモンスターをたおそう!',
        lang: 'ja',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#fdf6ec',
        theme_color: '#7c3aed',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      }
    })
  ]
}));
