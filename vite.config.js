/**
 * Configuración de Vite — PendulumLab UAC
 * ─────────────────────────────────────────────────────────────
 * Se configura la división de chunks (code splitting) para
 * separar las dependencias grandes (Firebase, Leaflet, Recharts)
 * en archivos independientes. Esto mejora el tiempo de carga
 * inicial ya que el navegador puede cachear cada librería.
 * ─────────────────────────────────────────────────────────────
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  build: {
    rollupOptions: {
      output: {
        // Separar librerías externas en chunks propios para mejor caché del navegador
        manualChunks: {
          // Chunk de React y el ecosistema de routing
          'vendor-react':   ['react', 'react-dom', 'react-router-dom'],

          // Chunk de Firebase (SDK grande, cambia poco)
          'vendor-firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore'],

          // Chunk de visualización (Recharts para gráficas)
          'vendor-charts':  ['recharts'],

          // Chunk del mapa interactivo
          'vendor-leaflet': ['leaflet', 'react-leaflet'],
        },
      },
    },
  },
});
