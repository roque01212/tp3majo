import styles from "./Etiqueta.module.css";

const estilosPorTipo = {
  inicial: styles.inicial,
  intermedio: styles.intermedio,
  avanzado: styles.avanzado,
  mañana: styles.maniana,
  tarde: styles.tarde,
  noche: styles.noche,
};

function Etiqueta({ texto, tipo }) {
  return (
    <span className={`${styles.etiqueta} ${estilosPorTipo[tipo] ?? styles.neutra}`}>
      {texto}
    </span>
  );
}

export default Etiqueta;
