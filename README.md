# Cursos: Astronomía, Meteorología y Azure AZ-104

Web estática con tres cursos:

- **Astronomía y astrofísica** (español): 45 lecciones en seis fases, con ejercicios corregidos al momento.
- **Meteorología** (español): 7 lecciones, de la atmósfera a la predicción numérica, con ejercicios corregidos al momento y una animación 3D en cada lección.
- **Azure AZ-104** (inglés): 18 lecciones que siguen la guía oficial del examen, con laboratorios, 303 preguntas y un examen de práctica.

## Cómo usarla

Abre la web publicada con GitHub Pages (Settings, Pages, rama `main`, carpeta raíz), o descarga el repositorio y abre `index.html` en el navegador.

El progreso se guarda en el navegador de cada equipo (localStorage). El tutor y la sincronización entre dispositivos solo funcionan en la versión publicada en Claude.

## Archivos

- `index.html`: la aplicación.
- `lecciones.js`: curso de astronomía.
- `meteo.js`: curso de meteorología.
- `az104.js`: curso AZ-104.
- `fig-*.js`: figuras interactivas. `fig-meteo3d.js` carga three.js r128 desde cdnjs la primera vez que se muestra una figura 3D.
- `katex.min.css` y `fonts/`: fórmulas matemáticas.
