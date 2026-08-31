import TarjetaComision from "../TarjetaComision/TarjetaComision";
import styles from "./ListaComisiones.module.css";

function ListaComisiones({ comisiones, onInscribir, sesion }) {
  return (
    <section className={styles.lista} aria-label="Listado de comisiones">
      {comisiones.map((comision) => (
        <TarjetaComision
          key={comision.id}
          comision={comision}
          onInscribir={onInscribir}
          sesion={sesion}
        />
      ))}
    </section>
  );
}

export default ListaComisiones;
