/**
 * Componente ProtectedRoute
 * ─────────────────────────────────────────────────────────────
 * Guarda de ruta que verifica:
 *   1. Si el usuario está autenticado (tiene sesión activa)
 *   2. Si el usuario tiene el rol requerido (para rutas de Admin/Docente)
 *
 * Si no cumple la condición, redirige a la pantalla de login.
 * Se usa en AppRouter.jsx para envolver las rutas protegidas.
 * ─────────────────────────────────────────────────────────────
 * Props:
 *   - children   : Componente hijo a renderizar si se cumple el guard
 *   - rolesPermitidos : Array de roles con acceso, ej: ['admin', 'docente']
 *                       Si está vacío, solo verifica que haya sesión activa.
 * ─────────────────────────────────────────────────────────────
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Spinner from './Spinner';

function ProtectedRoute({ children, rolesPermitidos = [] }) {
  const { usuario, cargando } = useAuth();

  // Mientras Firebase verifica el estado de auth, mostramos un spinner
  if (cargando) {
    return <Spinner />;
  }

  // Si no hay sesión activa, redirigir al login
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  // Si se requieren roles específicos, verificar que el usuario los tenga
  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(usuario.rol)) {
    // Redirigir al dashboard si está autenticado pero no tiene permisos
    return <Navigate to="/app/dashboard" replace />;
  }

  // Todo en orden: renderizar el contenido protegido
  return children;
}

export default ProtectedRoute;
