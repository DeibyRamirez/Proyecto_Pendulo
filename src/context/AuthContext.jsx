/**
 * Contexto de Autenticación — AuthContext
 * ─────────────────────────────────────────────────────────────
 * Provee el estado de sesión del usuario a toda la aplicación.
 * Escucha los cambios de autenticación de Firebase en tiempo real
 * y además carga el rol del usuario desde Firestore.
 *
 * Estructura del objeto `usuario` que se expone:
 *   {
 *     uid:         string,   // ID único de Firebase Auth
 *     email:       string,   // Correo electrónico
 *     displayName: string,   // Nombre visible
 *     rol:         string,   // 'estudiante' | 'docente' | 'admin'
 *   }
 *
 * Uso:
 *   import { useAuth } from '../hooks/useAuth';
 *   const { usuario, cargando } = useAuth();
 * ─────────────────────────────────────────────────────────────
 */

import { createContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

// Creamos el contexto con valores por defecto
export const AuthContext = createContext({
  usuario: null,
  cargando: true,
});

/**
 * Proveedor del contexto de autenticación.
 * Debe envolver toda la aplicación en main.jsx.
 */
export function AuthProvider({ children }) {
  // Estado del usuario autenticado (null = sin sesión)
  const [usuario, setUsuario] = useState(null);

  // Indicador de carga mientras Firebase verifica la sesión inicial
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Suscribirse a los cambios de autenticación de Firebase
    const cancelarSuscripcion = onAuthStateChanged(auth, async (usuarioFirebase) => {
      if (usuarioFirebase) {
        // Usuario autenticado: cargar su rol desde Firestore
        try {
          const referenciaDoc = doc(db, 'usuarios', usuarioFirebase.uid);
          const snapshotDoc = await getDoc(referenciaDoc);

          // Combinar datos de Auth con el rol de Firestore
          const datosUsuario = {
            uid:         usuarioFirebase.uid,
            email:       usuarioFirebase.email,
            displayName: usuarioFirebase.displayName,
            rol:         snapshotDoc.exists() ? snapshotDoc.data().rol : 'estudiante',
          };

          setUsuario(datosUsuario);
        } catch (error) {
          console.error('Error al cargar el rol del usuario:', error);
          // Si falla la consulta, asignar rol por defecto
          setUsuario({
            uid:         usuarioFirebase.uid,
            email:       usuarioFirebase.email,
            displayName: usuarioFirebase.displayName,
            rol:         'estudiante',
          });
        }
      } else {
        // Sin sesión activa
        setUsuario(null);
      }

      // La verificación inicial de Firebase ha terminado
      setCargando(false);
    });

    // Cancelar la suscripción cuando el componente se desmonte
    return () => cancelarSuscripcion();
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, cargando }}>
      {children}
    </AuthContext.Provider>
  );
}
