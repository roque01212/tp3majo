import TarjetaComision from "../TarjetaComision/TarjetaComision";
import styles from "./ListaComisiones.module.css";

function ListaComisiones({ comisiones, onInscribir }) {
  return (
    <section className={styles.lista} aria-label="Listado de comisiones">
      {comisiones.map((comision) => (
        <TarjetaComision
          key={comision.id}
          comision={comision}
          onInscribir={onInscribir}
        />
      ))}
    </section>
  );
}

export default ListaComisiones;
