# TP 13 - Cartelera de comisiones

Trabajo practico de React con componentes, props, renderizado condicional y estado en `App`.

## Estructura

- `src/datos.js`: contiene el arreglo inicial de comisiones.
- `src/App.jsx`: guarda el estado, filtra los datos y actualiza las inscripciones.
- `src/componentes/`: contiene un componente por archivo.
- Los estilos estan hechos con archivos `.module.css`.

## Justificacion de SinResultados

Resolvi el caso sin resultados con un ternario en `App` porque ese componente ya conoce el arreglo filtrado. Asi `ListaComisiones` queda dedicada solamente a recorrer con `.map()` y dibujar tarjetas cuando recibe datos.

## Punto extra

Tambien agregue un buscador por nombre de comision. Se combina con el filtro por turno encadenando dos `.filter()` sobre el mismo arreglo.
