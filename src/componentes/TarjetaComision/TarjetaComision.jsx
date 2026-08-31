import Etiqueta from "../Etiqueta/Etiqueta";
import styles from "./TarjetaComision.module.css";
import ListaComentarios from "../ListaComentarios/ListaComentarios";

function TarjetaComision({
  comision: { id, nombre, profe, cupo, inscriptos, turno, nivel },
  onInscribir,
  sesion
}) {
  const lugaresDisponibles = cupo - inscriptos;
  const sinCupo = inscriptos >= cupo;

  return (
    <article className={styles.tarjeta}>
      <div className={styles.cabecera}>
        <div>
          <h2>{nombre}</h2>
          <p>Prof. {profe}</p>
        </div>
        <div className={styles.etiquetas}>
          <Etiqueta texto={nivel} tipo={nivel} />
          <Etiqueta texto={turno} tipo={turno} />
        </div>
      </div>

      <div className={styles.cupo}>
        <span style={{color: `${lugaresDisponibles > 0 && lugaresDisponibles <= 3 && "#dc2626"}`}}>
          {inscriptos}/{cupo}
        </span>
        <p>
          {sinCupo ? "Sin cupo" : `${lugaresDisponibles} lugares disponibles`}
        </p>
      </div>

     

      <button
        type="button"
        className={styles.boton}
        disabled={sinCupo}
        onClick={() => onInscribir(id)}
      >
        Inscribirme
      </button>
      <ListaComentarios sesion={sesion} comisionId={id}/>
    </article>
  );
}

export default TarjetaComision;
