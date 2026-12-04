# Historial de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Cada versión recoge lo que se **añade**, **cambia** o **corrige**.

## [Sin publicar]

### Pendiente
- Bloque 1: perfil con trayectoria verificada y nivel de confianza.
- Bloque 2: Mesa de trabajo.
- Bloque 3: La Temporada.
- Bloque 4: Oportunidades.

## [0.3.0] · Bloque 0: base común

Nueva propuesta: **Trayectoria verificada + Mesa de trabajo + La Temporada**, centrada en el público del reto (directivos y profesionales del fútbol, no jugadores). Ver `docs/DISENO_FUNCIONAL.md`.

### Añadido
- `docs/DISENO_FUNCIONAL.md`: reto, propuesta de valor, mapa de páginas y plan por bloques.
- Portada pública nueva en `index.html` (problema, tres ideas, ciclo, para quién) con su propio `css/portada.css`.
- Sistema de diseño en `base.css` y `components.css`: un color por idea, escalas de espacios, radios y sombras, y componentes comunes (botones, etiquetas por tipo de publicación, avatar con iniciales, sello, insignias, progreso, avisos flotantes, bloque «en construcción»).
- `js/layout.js`: cabecera, pie y banner de prototipo comunes a todas las páginas, con menú «Más» y menú móvil.
- `js/datos.js`: datos ficticios de todo el prototipo (clubes, profesionales con trayectoria y avales, publicaciones, oportunidades, temporada).
- `js/estado.js`: memoria de la demo con `localStorage` y botón «Reiniciar demo».
- `js/utilidades.js` e `js/iconos.js`: funciones e iconos compartidos.
- Páginas nuevas: `feed.html`, `perfil.html`, `temporada.html`, con lo que contendrá cada una.
- Red (`perfiles.html`) funcionando: buscador, filtro por rol y «solo disponibles», con filtros desde la URL.

### Cambiado
- `empleo.html` → `oportunidades.html`; `certificacion.html` → `formacion.html`.
- Los datos pasan de `data/datos.json` (con `fetch`) a `js/datos.js`, para que la demo funcione con doble clic.
- La lógica de `main.js` (buscador, filtro por rol y menú móvil del PR #1) se reparte entre `js/paginas/red.js` y `js/layout.js`.
- Guía de Git movida a `docs/GUIA_GIT.md`.
- README, ARQUITECTURA y CONTRIBUTING actualizados.

### Eliminado
- Carpeta duplicada `uddea-web/` y `uddea-web.zip` subidos por error dentro del repositorio.
- `foro.html` (pasa a la Mesa de trabajo) y `mi-cuenta.html` (pasa a Mi perfil y La Temporada).
- Rol «Jugador/a» de los datos: queda fuera del alcance del reto.

## \[0.2.0\] · en desarrollo

### Añadido

- Estilos base con variables de color y tipografía (`base.css`).

- Generación dinámica de tarjetas desde `datos.json` mediante JS.

- Cabecera, portada (*hero*) con degradado, rejillas automáticas, pie de página y diseño adaptable a móvil (`layout.css`).

- Botones, chips, tarjetas de perfil, buscador y aviso de "página en construcción" (`components.css`).

- Logo híbrido (símbolo + texto) y favicon en la home.

- Buscador en vivo en la home que filtra las tarjetas de perfil sin distinguir mayúsculas ni tildes (`main.js`).

- `data/datos.json` con perfiles de ejemplo.

## \[0.1.0\] · esqueleto HTML

### Añadido

- `index.html` con las 8 zonas de la home, con textos de ejemplo.

- Siete páginas internas en `pages/` con cabecera, pie y aviso de construcción.

- Estructura de carpetas (`css/`, `js/`, `assets/`, `docs/`), `.gitignore` y primera versión del README.

- Guía de Git y GitHub en `docs/GUIA\_GIT.md`.

