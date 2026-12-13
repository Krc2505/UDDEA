# Diseño funcional · UDDEA

Qué hace la plataforma, para quién, con qué páginas y en qué orden se construye. Es el documento de referencia del equipo: **si una decisión cambia, se cambia aquí primero**.

> Estado: **Bloques 0, 1 y 2 terminados** (base común, trayectoria verificada y Mesa de trabajo). Bloques 3 y 4 pendientes.

---

## 1. El reto (según el PDF de UDDEA)

**Título del reto:** *Comunidad Digital para Directivos del Fútbol* (ULab UDDEA 2026-27).

| Pregunta | Respuesta del PDF |
|---|---|
| **¿Para quién?** | Directores deportivos · Scouts y analistas · Entrenadores y coordinadores · Nuevos profesionales del fútbol |
| **¿Por qué?** | Los profesionales están dispersos en muchas plataformas · Falta una red basada en confianza y validación · Faltan herramientas específicas del sector |
| **¿Qué se entrega?** | Propuesta de valor · Diseño funcional · Prototipo de la aplicación · Plan de negocio y de marketing |
| **No incluye** | Desarrollo y puesta en producción · Ampliación a otros perfiles profesionales o deportes |

Consecuencias para el proyecto:

- El público son **profesionales que toman decisiones** en el fútbol, no jugadores. Los datos de ejemplo ya no incluyen jugadores.
- Lo que se entrega es un **prototipo navegable con datos de ejemplo**, no una web en producción. No hay servidor, base de datos ni registro real.
- La propuesta debe **aportar más valor que una red generalista** (LinkedIn): por eso cada idea se diseña en el idioma del fútbol.

---

## 2. Propuesta de valor

> **La red de confianza del fútbol profesional.** Trayectorias avaladas por quienes trabajaron contigo, las necesidades reales de los clubes en una sola mesa de trabajo y una temporada de retos que convierte tu constancia en oportunidades.

### Las tres ideas

| Idea | Qué es | Qué la diferencia | Problema del PDF que resuelve |
|---|---|---|---|
| **Trayectoria verificada** | Perfil con la carrera dividida en etapas (club, cargo, temporadas) | Cada etapa la **avala quien estuvo allí** y, si el club está verificado, **la confirma el club**. Nivel de confianza explicable | Falta de confianza y validación |
| **Mesa de trabajo** | Feed de publicaciones del sector | Cada publicación tiene **tipo y acción propia**; «Útil» en vez de «me gusta»; orden por **relevancia para tu rol** | Dispersión · Falta de herramientas del sector |
| **La Temporada** | Retos que mejoran el perfil y la participación | Organizados **como una temporada de fútbol** (pretemporada, jornadas, mercado) y adaptados al **objetivo de carrera**. Premio: entrar en la **Convocatoria** que ven los clubes | Frecuencia de uso · Fidelización |

### El ciclo que une las tres ideas

```mermaid
flowchart LR
  A["1. Participas<br/>publicas, respondes, avalas"] --> B["2. Ganas confianza<br/>avales y reputación"]
  B --> C["3. Te ven los clubes<br/>Convocatoria y mínimos de confianza"]
  C --> D["4. Llegan oportunidades<br/>necesidades, ofertas, becas"]
  D --> A
```

Cuanto más participas, más confianza tiene tu perfil; cuanta más confianza, más te ven los clubes; y cada oportunidad es un motivo para volver.

---

## 3. Mapa de páginas

```mermaid
flowchart TD
  P["Portada pública<br/>index.html"] --> F["Mesa de trabajo<br/>feed.html"]
  F --> R["Red<br/>perfiles.html"]
  F --> O["Oportunidades<br/>oportunidades.html"]
  F --> T["La Temporada<br/>temporada.html"]
  F --> Y["Mi perfil<br/>perfil.html"]
  R --> X["Perfil de otro<br/>perfil.html?id=..."]
  F -.-> M["Más: Mentoría · Formación · Encuentros"]
```

| Página | Archivo | Qué hace | Bloque | Estado |
|---|---|---|:-:|:-:|
| Portada pública | `index.html` | Propuesta de valor para quien aún no está dentro | 0 | ✅ |
| Red | `pages/perfiles.html` | Directorio con buscador, filtro por rol y «solo disponibles» | 0 | ✅ |
| Perfil | `pages/perfil.html` | Mi perfil (`perfil.html`) o el de otro (`perfil.html?id=p3`) con trayectoria verificada | 1 | ✅ |
| Mesa de trabajo | `pages/feed.html` | Feed profesional: la pantalla de inicio de la plataforma | 2 | ✅ |
| La Temporada | `pages/temporada.html` | Retos, nivel, Convocatoria y recursos desbloqueables | 3 | ⏳ |
| Oportunidades | `pages/oportunidades.html` | Necesidades de club, ofertas y becas | 4 | ⏳ |
| Mentoría | `pages/mentoria.html` | Mentores y emparejamiento | Extra | ⏳ |
| Formación | `pages/formacion.html` | Formación continua y certificación | Extra | ⏳ |
| Encuentros | `pages/encuentros.html` | Eventos online y presenciales | Extra | ⏳ |

**Cambios respecto a la v0.2:**

- `foro.html` desaparece: el foro pasa a ser parte de la **Mesa de trabajo** (publicaciones de tipo *pregunta*).
- `mi-cuenta.html` desaparece: lo personal se reparte entre **Mi perfil** y **La Temporada**.
- `empleo.html` pasa a ser `oportunidades.html` (incluye necesidades de club y becas, no solo empleo).
- `certificacion.html` pasa a ser `formacion.html`.
- La home deja de ser una mezcla de todo y pasa a ser una **portada pública** que explica la propuesta.

---

## 4. Usuario de la demo

Quien abre la demo entra como **Álex Navarro** (id `yo`):

- Analista de rendimiento en **UD Puerto Azul** (Valencia, Segunda Federación).
- Objetivo de carrera: **analista de primer equipo en Primera Federación**.
- Trayectoria: 2 etapas. La antigua (Academia Fútbol Norte) **ya está avalada**; la actual (UD Puerto Azul) **aún no**.
- Temporada: 120 puntos (nivel *Promesa*).

La historia de la demo: Álex pide un aval a su etapa actual (Bloque 1), participa en la Mesa de trabajo (Bloque 2), completa retos y entra en la Convocatoria (Bloque 3) y se propone a la necesidad de analista del CD Meseta Central (Bloque 4). Así se recorren las tres ideas en un solo hilo.

---

## 5. Definición de cada bloque

Cada bloque sigue 4 pasos: **definir → diseñar → construir → revisar**. Las reglas de detalle (cálculos, textos) se cierran al empezar cada bloque.

### Bloque 0 · Base común ✅

- Repositorio limpio y mapa de páginas nuevo.
- Sistema de diseño (colores por idea, componentes) y cabecera/pie comunes por JavaScript.
- Datos de ejemplo de todo el prototipo (`js/datos.js`) y memoria de la demo (`js/estado.js`).
- Portada pública y Red funcionando.

### Bloque 1 · Trayectoria verificada ✅

**La regla de confianza** (cabe en una diapositiva):

1. La carrera se divide en **etapas**: club + cargo + años.
2. Una etapa solo la puede **avalar** quien estuvo en ese club en años que se solapan y tiene su propio perfil verificado (al menos una etapa avalada).
3. Si el club está **verificado** en UDDEA, puede **confirmar** la etapa.
4. Cada etapa suma hasta **3 puntos**: +1 primer aval · +1 segundo aval · +1 confirmación del club.
5. **Confianza = puntos conseguidos / puntos posibles.**

| Nivel | Condición |
|---|---|
| 0 · Sin verificar | Ningún punto |
| 1 · Básica | Algún punto |
| 2 · Media | ≥ 50 % de los puntos **y** la etapa actual avalada |
| 3 · Alta | ≥ 80 % de los puntos **y** todas las etapas avaladas |

**Por qué así:**
- Es **difícil de falsear**: no basta con que un amigo te recomiende; tiene que haber coincidido contigo en ese club, y a él también lo tienen que haber avalado.
- Es **explicable**: el perfil enseña de dónde sale cada punto, no un número opaco.
- **Premia la etapa actual**: para un club, lo más importante es lo que haces ahora.
- Las **oportunidades** (Bloque 4) piden un nivel mínimo, y La Temporada (Bloque 3) tiene retos para subirlo.

**Qué se puede hacer en la demo:**

| Acción | Dónde | Qué pasa |
|---|---|---|
| Pedir un aval | Mi perfil → etapa → *Pedir aval* | Solo aparecen quienes coincidieron contigo. Responden solos a los pocos segundos (demo) |
| Pedir confirmación al club | Mi perfil → etapa → *Pedir confirmación al club* | Solo si el club está verificado |
| Avalar a otra persona | Su perfil → etapa → *Avalar esta etapa* | Solo si coincidiste con ella; su confianza sube al momento |
| Marcarse disponible | Mi perfil → interruptor | Se ve en la Red y en el perfil |
| Ver el siguiente paso | Panel de confianza | Indica la acción que más sube tu nivel |

**Recorrido de la demo con Álex:** empieza en **Básica (33 %)** → pide un aval a Laura Fernández → **Media (50 %)** y ya cumple el mínimo de la oferta de analista del CD Meseta Central → confirmación del club → **67 %** → segundo aval → **Alta (83 %)**.

### Bloque 2 · Mesa de trabajo ✅

**Qué la diferencia de un feed de red social:**

| Idea | Cómo se ve en la demo | Por qué |
|---|---|---|
| **Cada publicación tiene tipo y acción propia** | Necesidad → *Proponerme* · Oferta → *Me interesa* / *Recomendar* · Análisis → *Guardar* · Pregunta → *Responder* · Evento → *Apuntarme* · Movimiento → *Ver su trayectoria* | Cada publicación lleva a hacer algo útil, no solo a reaccionar |
| **«Útil» en vez de «me gusta»** | Botón con estrella y contador | Se premia lo que ayuda a trabajar; da reputación al autor (Bloque 3) |
| **Orden por relevancia para tu rol** | Selector «Relevantes para mí / Más recientes / Más útiles» | Lo primero que ve un analista no es lo mismo que ve un director deportivo |
| **«¿Por qué lo veo?»** | Desplegable en cada publicación con los motivos | Transparencia: el usuario entiende y confía en el orden |
| **Confianza conectada** | Necesidades y ofertas indican el nivel que piden y si lo cumples, con enlace a «Mejorar mi confianza» | Une la Mesa con la Trayectoria verificada (Bloque 1) |
| **Habla el club, firma la persona** | Las necesidades y ofertas salen con el escudo del club y «Publicado por…» | Un club verificado da garantía de que la oferta es real |

**Orden por relevancia (puntos):**

| Motivo | Puntos |
|---|---|
| La publicación interesa a tu rol | +3 |
| Es reciente | de +2 (hoy) a 0 (pierde 0,4 por día) |
| La han marcado como útil | +1 por cada 15, máximo +2 |
| Pide un nivel de confianza que ya cumples | +1 |
| Coincidiste con quien la publica | +0,5 |

El **rol pesa más** que la popularidad a propósito: es una herramienta de trabajo, no un concurso de visibilidad.

**Qué se puede hacer en la demo:** publicar (análisis, pregunta o movimiento; las necesidades y ofertas solo las publican clubes), marcar como útil, guardar, responder preguntas, apuntarse a eventos, proponerse a necesidades (solo si se cumple el nivel de confianza), filtrar por tipo, ver guardados y mis publicaciones.

**Columnas laterales:** a la izquierda, mi perfil con su confianza y el siguiente paso para subirla, y atajos (guardados, publicaciones, candidaturas, eventos). A la derecha, mi Temporada (nivel, puntos y reto de la jornada), las oportunidades de mi rol con su requisito y las personas a las que puedo avalar.

**Recorrido de la demo:** Álex intenta proponerse a la necesidad de analista del CD Meseta Central → la Mesa le dice que pide confianza media y él tiene básica → va a su perfil, consigue un aval → vuelve y ya puede proponerse.

### Bloque 3 · La Temporada

- Fases: pretemporada, jornada actual y ventana de mercado.
- Retos adaptados al objetivo de carrera; se completan **haciendo la acción real** en la demo (pedir un aval, marcar útil, proponerse…).
- Niveles: Cantera → Promesa → Titular → Capitán → Referente.
- **Convocatoria** de la jornada y recursos desbloqueables (plantillas del sector).

### Bloque 4 · Oportunidades

- Listado de necesidades, ofertas y becas con filtros.
- Nivel de confianza mínimo para postular: si no llegas, la página te dice qué te falta (y qué reto te ayuda).
- Postular en un clic y ver mis candidaturas.

---

## 6. Datos de ejemplo

Todo está en [`js/datos.js`](../js/datos.js). Resumen del modelo:

| Colección | Campos principales |
|---|---|
| `clubes` | `id`, `nombre`, `siglas`, `ciudad`, `categoria`, `verificado` |
| `profesionales` | `id`, `nombre`, `rol`, `club`, `objetivo`, `competencias`, `disponible`, `mentor`, `trayectoria[]` |
| `trayectoria[]` (etapa) | `club`, `cargo`, `desde`, `hasta` (`null` = actual), `avales[]`, `club_confirma` |
| `publicaciones` | `id`, `tipo`, `autor`, `fecha`, `titulo`, `texto`, `roles[]`, `utiles`, `respuestas` |
| `oportunidades` | `id`, `tipo`, `club`, `puesto`, `rol`, `requisitos[]`, `confianza_minima`, `fecha_limite` |
| `temporada` | `jornada_actual`, `ventanas[]`, `niveles[]`, `retos[]`, `recursos[]` |

Todos los nombres de personas y clubes son **ficticios**. Las categorías (Primera, Segunda y Tercera Federación) sí son reales, para que el ejemplo sea creíble.

---

## 7. Fuera de alcance del prototipo

- Registro, inicio de sesión y contraseñas reales.
- Servidor, base de datos y mensajes entre usuarios reales.
- Verificación real de clubes (en la demo es un dato fijo).

Estas piezas se describen en la propuesta como **siguiente fase**, pero no se construyen: el PDF lo deja fuera del alcance.
