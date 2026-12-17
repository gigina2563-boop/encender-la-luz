# ENCENDER LA LUZ — Plan de implementación documental

## Dirección editorial y diseño

Documental web de scrollytelling en español, construido como una cinta de archivo que muta con cada salto temporal: del papel envejecido y la máquina de escribir de Watergate al negro de interfaz y redes de 2025. La experiencia privilegia la evidencia, la trazabilidad y el contraste entre encuadre oficial y material verificable.

- **Movimiento**: documental de archivo / periodismo de datos / interfaz de sala de evidencias.
- **Principios**: evidencia antes que ornamento; cada imagen con crédito; estados procesales visibles; cambio de estética por época; lectura vertical con momentos de comparación.
- **Paleta**: papel `#F5F3EE`, tinta `#111111`, rojo editorial `#B3001B`; para Argentina digital `#070707`, blanco frío y sellos procesales; el rojo se conserva como señal de quiebre.
- **Layout**: índice lateral pegajoso, capítulos a pantalla completa, bloques asimétricos, fichas de archivo y tarjetas teóricas desplegables.
- **Tipografía**: IBM Plex Mono para archivo, fechas, etiquetas y citas; Plus Jakarta Sans para lectura y navegación.
- **Interacción**: navegación por capítulos, progreso de lectura, comparador Archivo/Ficción, círculo de poder por estado, tarjetas teóricas expandibles y reservado de video sin fingir que existe un clip.
- **Voz**: sobria, investigativa, explícita sobre lo que es archivo real, referencia periodística o espacio pendiente de material original.

## Arquitectura

- `client/src/App.tsx`: aplicación documental de una sola ruta, con capítulos Watergate, Nisman, Panamá Papers, Cuadernos y $LIBRA.
- `client/src/index.css`: sistema visual por capítulo, layout editorial, responsive y microinteracciones de scroll.
- `client/public/archive/`: fotografías reales descargadas desde resultados periodísticos/institucionales y rotuladas con créditos dentro de la interfaz.
- `client/public/manus-routes.json`: manifest reducido a `/`.

## Fuentes y restricciones editoriales

- Watergate: U.S. House of Representatives History, HISTORY y National Archives; incluye el hueco de 18m30s, Barbara Jordan, los cinco intrusos y los coordinadores.
- Panamá Papers: International Consortium of Investigative Journalists (ICIJ), investigación publicada el 3 de abril de 2016.
- Nisman, Cuadernos y $LIBRA: recursos de prensa identificados durante la investigación; la interfaz los marca como referencia periodística y no como sentencia.
- El clip de Barbara Jordan y la interrupción de Santiago Caputo quedan como espacios reservados, no se simula reproducción ni se inventa audio.
- Los sellos procesales se presentan como rótulos editoriales del documental; no sustituyen una resolución judicial ni constituyen asesoramiento legal.
