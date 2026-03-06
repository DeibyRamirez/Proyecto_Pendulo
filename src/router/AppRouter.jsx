/**
 * Enrutador Principal — AppRouter
 * ─────────────────────────────────────────────────────────────
 * Define la estructura de navegación completa de la aplicación
 * usando React Router v6 con rutas anidadas.
 *
 * Estructura de rutas:
 *
 *   /                     → Redirige a /app/dashboard (o /login si no hay sesión)
 *   /login                → Pantalla de ingreso (pública)
 *   /register             → Pantalla de registro (pública)
 *
 *   /app                  → Shell principal (requiere autenticación)
 *     /app/dashboard      → Dashboard tiempo real (RF-05, RF-06, RF-09)
 *     /app/reservas       → Sistema de reservas (RF-10, RF-11)
 *     /app/historial      → Historial y exportación CSV (RF-12, RF-13)
 *     /app/mapa           → Mapa interactivo WPA (RF-17, RF-18)
 *     /app/qr             → Código QR del péndulo
 *     /app/admin          → Panel de administración (solo Admin/Docente)
 *
 * ─────────────────────────────────────────────────────────────
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

/* Componentes de layout */
import AppShell from '../components/layout/AppShell';

/* Guard de rutas protegidas */
import ProtectedRoute from '../components/ui/ProtectedRoute';

/* Páginas públicas */
import LoginPage    from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';

/* Páginas protegidas (requieren sesión activa) */
import DashboardPage from '../pages/DashboardPage';
import ReservasPage  from '../pages/ReservasPage';
import HistorialPage from '../pages/HistorialPage';
import MapaPage      from '../pages/MapaPage';
import QRPage        from '../pages/QRPage';

/* Páginas restringidas (solo Admin y Docente) */
import AdminPage from '../pages/admin/AdminPage';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── RUTA RAÍZ ── */}
        {/* Redirige siempre al dashboard; ProtectedRoute se encarga del login si no hay sesión */}
        <Route path="/" element={<Navigate to="/app/dashboard" replace />} />

        {/* ── RUTAS PÚBLICAS ── */}
        {/* Accesibles sin autenticación */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ── RUTAS PROTEGIDAS ── */}
        {/* Todas las rutas bajo /app requieren sesión activa */}
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          {/* Ruta por defecto de /app → redirige al dashboard */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* Dashboard con datos en tiempo real (RF-05, RF-06, RF-09) */}
          <Route path="dashboard" element={<DashboardPage />} />

          {/* Sistema de reservas con calendario (RF-10, RF-11) */}
          <Route path="reservas" element={<ReservasPage />} />

          {/* Historial de experimentos y exportación CSV (RF-12, RF-13, RF-14) */}
          <Route path="historial" element={<HistorialPage />} />

          {/* Mapa interactivo de la red WPA mundial (RF-17, RF-18, RF-19) */}
          <Route path="mapa" element={<MapaPage />} />

          {/* Código QR del péndulo para acceso desde el laboratorio */}
          <Route path="qr" element={<QRPage />} />

          {/* Panel de administración — solo accesible para Admin y Docente (RF-01, RF-03) */}
          <Route
            path="admin"
            element={
              <ProtectedRoute rolesPermitidos={['admin', 'docente']}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* ── RUTA COMODÍN ── */}
        {/* Cualquier ruta no definida redirige al dashboard */}
        <Route path="*" element={<Navigate to="/app/dashboard" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
