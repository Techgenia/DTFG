import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '',
  plugins: [tailwindcss(), react()],
  server: {
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 1500,

    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],

          about: ['./src/pages/About.jsx'],
          home: ['./src/pages/Home.jsx'],
        },
      },
    },
  },
});
