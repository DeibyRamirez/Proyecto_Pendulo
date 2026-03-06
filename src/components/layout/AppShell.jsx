/**
 * Componente AppShell
 * ─────────────────────────────────────────────────────────────
 * Contenedor principal de la aplicación autenticada.
 * Implementa el grid de 3 zonas: Topbar, Sidebar y Contenido.
 * El <Outlet /> de React Router renderiza la página activa.
 *
 * Estructura del grid (tomada del wireframe v1.0):
 *   ┌──────────────────────────────┐
 *   │         TOPBAR (56px)        │
 *   ├──────────┬───────────────────┤
 *   │          │                   │
 *   │ SIDEBAR  │   CONTENIDO       │
 *   │ (220px)  │   (Outlet)        │
 *   │          │                   │
 *   └──────────┴───────────────────┘
 *
 * Desarrollo completo del layout en el Hito 2.
 * ─────────────────────────────────────────────────────────────
 */

import { Outlet } from 'react-router-dom';

function AppShell() {
  return (
    /* Contenedor raíz — se desarrollará en el Hito 2 con Topbar y Sidebar reales */
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* El Outlet renderiza la página de la ruta activa (dashboard, reservas, etc.) */}
      <Outlet />
    </div>
  );
}

export default AppShell;
