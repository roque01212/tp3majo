import styles from "./Encabezado.module.css";

function Encabezado({
  titulo,
  totalComisiones,
  totalDisponibles,
  onCerrarSesion,
}) {
  return (
    <header className={styles.encabezado}>
      <div className={styles.contenedor}>
        <div>
          <p className={styles.materia}>Desarrollo Web con React JS</p>
          <h1>{titulo}</h1>
        </div>

        <div className={styles.acciones}>
          <div className={styles.estadisticas}>
            <article className={styles.dato}>
              <span>{totalComisiones}</span>
              <p>Comisiones</p>
            </article>

            <article className={styles.dato}>
              <span>{totalDisponibles}</span>
              <p>Con cupo</p>
            </article>
          </div>

          <button
            className={styles.botonCerrar}
            onClick={onCerrarSesion}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}

export default Encabezado;