# Historial de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Cada versión recoge lo que se **añade**, **cambia** o **corrige**.

## [Sin publicar]

### Pendiente
- Extras: Mentoría, Formación y Encuentros.

## [0.7.0] · Bloque 4: Oportunidades

### Añadido
- Página Oportunidades (`oportunidades.html`, `js/paginas/oportunidades.js`, `css/oportunidades.css`): necesidades de club, ofertas y becas.
- «Mi situación»: confianza actual, a cuántas oportunidades se puede optar y el siguiente paso.
- Requisito de confianza en cada tarjeta y, si no se cumple, «Qué te falta» con la acción del perfil y el reto de La Temporada que ayuda.
- Postular en un clic con el perfil verificado y seguimiento (Enviada → Vista por el club → Entrevista). En la demo el club ve el perfil a los 3 segundos.
- «Mis candidaturas», «Postular sin currículum» y «Para los clubes».
- Filtros por texto, rol, tipo y «Solo las que cumplo»; enlaces directos `#op1` resaltados.
- Recorrido completo de 5 minutos para la presentación en `docs/DISENO_FUNCIONAL.md`.

### Cambiado
- `candidaturas.js` se carga en todas las páginas y gestiona el estado de cada candidatura.

## [0.6.0] · Bloque 3: La Temporada

### Añadido
- `js/temporada.js`: retos que se cumplen solos al hacer la acción real, puntos calculados, niveles, racha, insignias, recursos desbloqueables, Convocatoria semanal, plan hacia el objetivo de carrera y anuncio de retos cumplidos en cualquier página.
- Página La Temporada (`temporada.html`, `js/paginas/temporada.js`, `css/temporada.css`): cabecera de nivel, calendario pretemporada · jornada · mercado, plan de 4 pasos, retos por fase con su recompensa y botón al sitio donde se cumplen, Convocatoria con sus 3 condiciones, recursos y explicación.
- Control de demo «Simular mercado abierto».
- El perfil muestra el nivel de La Temporada, las insignias y si estás convocado.

### Cambiado
- La Mesa de trabajo usa La Temporada real (nivel, racha, reto pendiente y «Convocado»).
- Reto «Consigue tu primer aval» → «Avala tu etapa actual» (ya se tenía un aval de partida).
- Los puntos ya no se guardan: se calculan a partir de los retos cumplidos. La memoria de la demo pasa a `uddea-demo-v2`.
- Elena Prieto aparece como disponible (para poblar la Convocatoria).

## [0.5.0] · Bloque 2: Mesa de trabajo

### Añadido
- Mesa de trabajo (`feed.html`, `js/paginas/feed.js`, `css/feed.css`) con 3 columnas: mi perfil y atajos · publicaciones · mi Temporada y oportunidades.
- Seis tipos de publicación con acción propia: Proponerme, Me interesa, Recomendar, Guardar, Responder, Apuntarme, Ver su trayectoria.
- Botón «Útil» en lugar de «me gusta».
- Orden por relevancia para el rol (rol, fecha, útiles, confianza, coincidencias) y «¿Por qué lo veo?» en cada publicación.
- Publicar análisis, preguntas y movimientos, con validación del título.
- Filtros por tipo, «Para mi rol», guardados y mis publicaciones; orden por relevancia, fecha o útiles.
- `js/candidaturas.js`: proponerse a una oportunidad solo si se cumple el nivel de confianza que pide.
- Nuevo campo `inscripciones` en la memoria de la demo.

## [0.4.0] · Bloque 1: trayectoria verificada

### Añadido
- Regla de confianza: etapas, avales solo de quien coincidió en el club, confirmación del club, 3 puntos por etapa y 4 niveles (ver `docs/DISENO_FUNCIONAL.md`).
- `js/confianza.js`: cálculo de la confianza, perfil efectivo (datos + acciones del usuario), candidatos para avalar y acciones de la demo.
- Página de perfil (`perfil.html`, `js/paginas/perfil.js`, `css/perfil.css`): cabecera con objetivo e insignias, trayectoria en línea de tiempo, panel de confianza con desglose y siguiente paso, explicación del cálculo.
- Pedir aval (ventana con las personas que coincidieron), pedir confirmación al club y avalar a otras personas. En la demo, las solicitudes se aceptan solas a los pocos segundos.
- Interruptor «Disponible en el mercado».
- Componentes nuevos: insignia de nivel de confianza, puntos de etapa, interruptor y ventana modal (`<dialog>`).

### Cambiado
- La Red muestra el nivel de confianza de cada perfil.
- Datos de ejemplo revisados para que todos los avales cumplan la regla de coincidencia.
- La portada enlaza al perfil verificado de ejemplo.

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

