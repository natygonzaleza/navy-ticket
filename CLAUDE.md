# navy ticket

## Contexto

Prototipo front-end para un taller en vivo. Prioriza la claridad visual y un flujo fácil de demostrar.

## Documentos del proyecto

Lee estos archivos antes de construir o modificar pantallas. Señala cualquier contradicción entre los documentos y el encargo.

- docs/arquitectura-base-reserva-transporte.md
- docs/historias-usuario.md

## Alcance

- Los datos simulados se mantienen en `src/data/mock.json`.
- El prototipo funciona sin backend ni autenticación.
- Diseña primero para celular. En pantallas anchas centra el contenido y limita su ancho a `--max-content-width`.
- El proyecto está preparado para desplegarse en Vercel desde GitHub.

## Marca y sistema de diseño

- Nombre visible en el encabezado: navy ticket.
- Paleta azul marino con acento amarillo. Los valores están en `src/styles/tokens.css`.
- Nunito Sans de Google Fonts para títulos y cuerpo.
- Usa únicamente Material Symbols para los íconos. Evita emojis en la interfaz y en los datos.
- Inspiración visual sin referencia específica.

## Principios de Material Design

- Aplica espaciado en múltiplos de 8 px.
- Usa radios de 12 px en tarjetas y 24 px en botones.
- Usa sombras suaves para señalar elevación.
- Usa 32 px para H1, 24 px para H2, 16 px para el cuerpo y 12 px para textos auxiliares.
- Da a cada control un área táctil mínima de 48 px.

## Convenciones de interfaz

- Los botones de acción principal ocupan el ancho completo del contenedor.
- El título y la bajada de cada pantalla comparten el mismo padding horizontal.
- Usa `ImagePlaceholder` para representar fotos. El fondo y el ícono toman sus colores de `--color-placeholder-bg` y `--color-placeholder-icon`.

## Convenciones de código

- Usa componentes funcionales con un componente reutilizable por archivo en `src/components/`.
- Usa `useState` o `useReducer` para el estado.
- Reemplaza el aviso temporal de `src/App.jsx` al construir la primera pantalla.
