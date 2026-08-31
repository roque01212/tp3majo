import { useState } from "react";
import styles from "./LoginPage.module.css";
import { iniciarSesion, registrarse } from "../../services/auth";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modoRegistro, setModoRegistro] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const { error } = modoRegistro
      ? await registrarse(email, password)
      : await iniciarSesion(email, password);

    if (error) {
      setError(error.message);
    }
  };

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <div className={styles.header}>
          <span className={styles.badge}>
            {modoRegistro ? "Crear cuenta" : "Bienvenido"}
          </span>

          <h1 className={styles.title}>
            {modoRegistro ? "Registrarse" : "Iniciar sesión"}
          </h1>

          <p className={styles.description}>
            {modoRegistro
              ? "Completá tus datos para crear una nueva cuenta."
              : "Ingresá con tu correo y contraseña para continuar."}
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="email">
              Email
            </label>

            <input
              id="email"
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@email.com"
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">
              Contraseña
            </label>

            <input
              id="password"
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresá tu contraseña"
              required
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button className={styles.submitButton} type="submit">
            {modoRegistro ? "Registrarme" : "Iniciar sesión"}
          </button>
        </form>

        <div className={styles.footer}>
          <span>
            {modoRegistro
              ? "¿Ya tenés una cuenta?"
              : "¿Todavía no tenés una cuenta?"}
          </span>

          <button
            className={styles.secondaryButton}
            type="button"
            onClick={() => {
              setModoRegistro((prev) => !prev);
              setError("");
            }}
          >
            {modoRegistro ? "Iniciar sesión" : "Registrarme"}
          </button>
        </div>
      </section>
    </main>
  );
};