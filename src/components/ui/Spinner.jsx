/**
 * Componente Spinner
 * ─────────────────────────────────────────────────────────────
 * Indicador de carga global que se muestra mientras Firebase
 * verifica el estado de autenticación al iniciar la app.
 * ─────────────────────────────────────────────────────────────
 */

const estilos = {
  contenedor: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    width: '100%',
    backgroundColor: 'var(--bg)',
  },
  circulo: {
    width: '36px',
    height: '36px',
    border: '3px solid var(--border)',
    borderTop: '3px solid var(--accent)',
    borderRadius: '50%',
    animation: 'girar 0.8s linear infinite',
  },
};

// Inyectamos la animación de giro directamente (no requiere archivo CSS separado)
const estiloAnimacion = `
  @keyframes girar {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
`;

function Spinner() {
  return (
    <>
      <style>{estiloAnimacion}</style>
      <div style={estilos.contenedor}>
        <div style={estilos.circulo} />
      </div>
    </>
  );
}

export default Spinner;
