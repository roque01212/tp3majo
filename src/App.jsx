import { useState } from "react";
import { comisiones as datosIniciales } from "./datos";
import Encabezado from "./componentes/Encabezado/Encabezado";
import Filtros from "./componentes/Filtros/Filtros";
import ListaComisiones from "./componentes/ListaComisiones/ListaComisiones";
import SinResultados from "./componentes/SinRespuesta/SinResultados";
import styles from "./App.module.css";

const titulo = "Cartelera de comisiones";

function App() {
  const [comisiones, setComisiones] = useState(datosIniciales);
  const [turnoActivo, setTurnoActivo] = useState("todos");
  const [busqueda, setBusqueda] = useState("");

  const totalDisponibles = comisiones.filter(
    (comision) => comision.inscriptos < comision.cupo,
  ).length;

  const comisionesFiltradas = comisiones
    .filter(
      (comision) => turnoActivo === "todos" || comision.turno === turnoActivo,
    )
    .filter((comision) =>
      busqueda.trim() === ""
        ? true
        : comision.nombre.toLowerCase().includes(busqueda.toLowerCase().trim()),
    );

  function inscribirEstudiante(id) {
    setComisiones((comisionesActuales) =>
      comisionesActuales.map((comision) =>
        comision.id === id && comision.inscriptos < comision.cupo
          ? { ...comision, inscriptos: comision.inscriptos + 1 }
          : comision,
      ),
    );
  }

  return (
    <div className={styles.app}>
      <Encabezado
        titulo={titulo}
        totalComisiones={comisiones.length}
        totalDisponibles={totalDisponibles}
      />

      <main className={styles.contenido}>
        <Filtros
          turnoActivo={turnoActivo}
          onCambiarTurno={setTurnoActivo}
          busqueda={busqueda}
          onCambiarBusqueda={setBusqueda}
        />

        {comisionesFiltradas.length > 0 ? (
          <ListaComisiones
            comisiones={comisionesFiltradas}
            onInscribir={inscribirEstudiante}
          />
        ) : (
          <SinResultados />
        )}
      </main>
    </div>
  );
}

export default App;
