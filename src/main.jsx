/**
 * Punto de Entrada de la Aplicación — main.jsx
 * ─────────────────────────────────────────────────────────────
 * Aquí se monta React en el DOM y se configuran los proveedores
 * globales que deben envolver toda la aplicación:
 *
 *   1. AuthProvider  → Provee el estado de sesión y rol del usuario
 *   2. AppRouter     → Gestiona la navegación entre páginas
 * ─────────────────────────────────────────────────────────────
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* Estilos globales (variables CSS, reset, fuentes) */
import './styles/globals.css';

/* Proveedor de autenticación global */
import { AuthProvider } from './context/AuthContext';

/* Enrutador principal */
import AppRouter from './router/AppRouter';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AuthProvider envuelve todo para que cualquier componente acceda al usuario */}
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  </StrictMode>
);
