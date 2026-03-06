/**
 * Hook useAuth
 * ─────────────────────────────────────────────────────────────
 * Hook personalizado para consumir el AuthContext de forma
 * sencilla desde cualquier componente de la aplicación.
 *
 * Retorna: { usuario, cargando }
 *
 * Ejemplo de uso:
 *   const { usuario, cargando } = useAuth();
 *   if (!usuario) return <Redirect to="/login" />;
 * ─────────────────────────────────────────────────────────────
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const contexto = useContext(AuthContext);

  // Alerta en desarrollo si se usa fuera del AuthProvider
  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un <AuthProvider>');
  }

  return contexto;
}
