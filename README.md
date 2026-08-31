# TP - Login con Supabase Auth y CRUD

La tabla `comentarios` utiliza RLS: SELECT permite leer a usuarios autenticados, INSERT permite crear comentarios propios, UPDATE permite editar únicamente los propios y DELETE permite borrar únicamente los propios. Si se elimina una política, Supabase bloquea esa operación aunque la interfaz intente realizarla. También se comprobó desde SQL Editor que un usuario sin sesión no puede insertar comentarios.

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

## Row Level Security (RLS)

La tabla `comentarios` utiliza RLS: SELECT permite leer a usuarios autenticados, INSERT permite crear comentarios propios, UPDATE permite editar únicamente los propios y DELETE permite borrar únicamente los propios. Si se elimina una política, Supabase bloquea la operación correspondiente. También se comprobó desde SQL Editor que un intento de INSERT usando el rol `anon` es rechazado por la política RLS.
