import styles from "./Filtros.module.css";

const turnos = ["todos", "mañana", "tarde", "noche"];

function Filtros({ turnoActivo, onCambiarTurno, busqueda, onCambiarBusqueda }) {
  return (
    <section className={styles.filtros} aria-label="Filtros de comisiones">
      <div className={styles.botones}>
        {turnos.map((turno) => (
          <button
            className={`${styles.boton} ${
              turnoActivo === turno ? styles.activo : ""
            }`}
            type="button"
            key={turno}
            onClick={() => onCambiarTurno(turno)}
            aria-pressed={turnoActivo === turno}
          >
            {turno}
          </button>
        ))}
      </div>

      <label className={styles.buscador}>
        <span>Buscar comisión</span>
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => onCambiarBusqueda(evento.target.value)}
          placeholder="Ej: Desarrollo Web"
        />
      </label>
    </section>
  );
}

export default Filtros;
