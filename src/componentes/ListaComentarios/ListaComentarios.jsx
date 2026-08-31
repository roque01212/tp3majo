import { useEffect, useState } from "react";
import {
  obtenerComentarios,
  crearComentario,
  actualizarComentario,
  eliminarComentario,
} from "../../services/comentarios";
import styles from "./ListaComentarios.module.css";

function ListaComentarios({ comisionId, sesion }) {
  const [comentarios, setComentarios] = useState([]);
  const [contenido, setContenido] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [textoEditado, setTextoEditado] = useState("");
  const [error, setError] = useState("");

  const cargarComentarios = async () => {
    const { data, error } = await obtenerComentarios(comisionId);

    if (error) {
      setError(error.message);
      return;
    }

    setComentarios(data);
  };

  useEffect(() => {
    cargarComentarios();
  }, [comisionId]);

  const handleCrearComentario = async (e) => {
    e.preventDefault();

    if (!contenido.trim()) return;

    setError("");

    const { error } = await crearComentario(
      comisionId,
      contenido.trim()
    );

    if (error) {
      setError(error.message);
      return;
    }

    setContenido("");
    await cargarComentarios();
  };

  const comenzarEdicion = (comentario) => {
    setEditandoId(comentario.id);
    setTextoEditado(comentario.contenido);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setTextoEditado("");
  };

  const confirmarEdicion = async (id) => {
    if (!textoEditado.trim()) return;

    const { error } = await actualizarComentario(
      id,
      textoEditado.trim()
    );

    if (error) {
      setError(error.message);
      return;
    }

    setEditandoId(null);
    setTextoEditado("");

    await cargarComentarios();
  };

  const handleEliminarComentario = async (id) => {
    const { error } = await eliminarComentario(id);

    if (error) {
      setError(error.message);
      return;
    }

    setComentarios((comentariosActuales) =>
      comentariosActuales.filter(
        (comentario) => comentario.id !== id
      )
    );
  };

  return (
    <section className={styles.comentarios}>
      <h3 className={styles.titulo}>Comentarios</h3>

      <form
        className={styles.formulario}
        onSubmit={handleCrearComentario}
      >
        <textarea
          className={styles.textarea}
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          placeholder="Escribí un comentario..."
          rows="3"
        />

        <button className={styles.botonAgregar} type="submit">
          Comentar
        </button>
      </form>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.lista}>
        {comentarios.length === 0 ? (
          <p className={styles.sinComentarios}>
            Todavía no hay comentarios.
          </p>
        ) : (
          comentarios.map((comentario) => (
            <article
              key={comentario.id}
              className={styles.comentario}
            >
              {editandoId === comentario.id ? (
                <>
                  <textarea
                    className={styles.textarea}
                    value={textoEditado}
                    onChange={(e) =>
                      setTextoEditado(e.target.value)
                    }
                  />

                  <div className={styles.acciones}>
                    <button
                      type="button"
                      className={styles.botonGuardar}
                      onClick={() =>
                        confirmarEdicion(comentario.id)
                      }
                    >
                      Guardar
                    </button>

                    <button
                      type="button"
                      className={styles.botonCancelar}
                      onClick={cancelarEdicion}
                    >
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className={styles.contenido}>
                    {comentario.contenido}
                  </p>

                  <small className={styles.fecha}>
                    {new Date(
                      comentario.creado_en
                    ).toLocaleString()}
                  </small>

                  {comentario.autor_id === sesion.user.id && (
                    <div className={styles.acciones}>
                      <button
                        type="button"
                        className={styles.botonEditar}
                        onClick={() =>
                          comenzarEdicion(comentario)
                        }
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className={styles.botonBorrar}
                        onClick={() =>
                          handleEliminarComentario(
                            comentario.id
                          )
                        }
                      >
                        Borrar
                      </button>
                    </div>
                  )}
                </>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default ListaComentarios;