# Diseño funcional · UDDEA

Qué hace la plataforma, para quién, con qué páginas y en qué orden se construye. Es el documento de referencia del equipo: **si una decisión cambia, se cambia aquí primero**.

> Estado: **Bloques 0 a 4 terminados**: las tres ideas y las oportunidades funcionan en la demo. Quedan como extra Mentoría, Formación y Encuentros.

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
| La Temporada | `pages/temporada.html` | Retos, nivel, Convocatoria y recursos desbloqueables | 3 | ✅ |
| Oportunidades | `pages/oportunidades.html` | Necesidades de club, ofertas y becas | 4 | ✅ |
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
- Temporada: 120 puntos (nivel *Promesa*): 40 de jornadas anteriores + los dos retos de pretemporada ya hechos. Racha de 3 jornadas.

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

### Bloque 3 · La Temporada ✅

**Qué la diferencia de la gamificación típica (puntos e insignias):**

| Idea | Cómo se ve en la demo | Por qué |
|---|---|---|
| **Una temporada de fútbol** | Pretemporada (una vez) → Jornada 15 (retos semanales) → Mercado de invierno (retos especiales del 2 ene al 2 feb) | Habla el idioma del sector y marca un ritmo semanal, no diario: un directivo no entra a mantener una racha cada día |
| **Los retos se cumplen solos** | Al pedir un aval, responder, publicar o proponerse, aparece el aviso «Reto cumplido» en cualquier página | Los retos no son un juego aparte: son las acciones que de verdad mejoran el perfil |
| **Adaptados al rol y al objetivo** | Retos marcados «Para tu rol» y un **plan de 4 pasos** hacia el objetivo de carrera | Convierte los retos en un plan de carrera |
| **Recompensas con valor profesional** | **Convocatoria** semanal que ven los clubes · **recursos** del sector (plantillas y guías) · **insignias** visibles en el perfil | Más útil que «más alcance»: te pone delante de los clubes |
| **Lo ganado no se pierde** | Un reto cumplido sigue cumplido aunque luego se deshaga la acción | Como un partido ganado; evita frustración |

**Los retos y cuándo se cumplen:**

| Fase | Reto | Se cumple cuando… | Recompensa |
|---|---|---|---|
| Pretemporada | Completa tu ficha | Hay resumen, 3 competencias e idiomas | 50 pts |
| Pretemporada | Define tu objetivo de carrera | Hay objetivo | 30 pts |
| Pretemporada | Avala tu etapa actual | La etapa actual tiene un aval (Bloque 1) | 80 pts · insignia «Trayectoria avalada» · guía de entrevista |
| Jornada | Responde una pregunta | Respondes en la Mesa (Bloque 2) | 40 pts · plantilla de scouting |
| Jornada | Comparte un análisis *(solo analistas y scouts)* | Publicas un análisis | 60 pts · plantilla de análisis de rival |
| Jornada | Avala a un excompañero | Avalas a alguien (Bloque 1) | 30 pts |
| Jornada | Marca 3 publicaciones como útiles | 3 «Útil» en la Mesa | 15 pts |
| Mercado | Actívate como disponible | Interruptor del perfil, con el mercado abierto | 40 pts · insignia «En el mercado» |
| Mercado | Proponte a una necesidad | Te propones a una oportunidad (Bloque 4) | 70 pts · plantilla de planificación |

**Niveles:** Cantera (0) → Promesa (100) → Titular (300) → Capitán (600) → Referente (1000).

**La Convocatoria** (recompensa principal): lista semanal que ven los clubes. Para entrar hay que cumplir **3 condiciones**: estar disponible en el mercado, tener confianza media o más (Bloque 1) y haber cumplido algún reto de la jornada.

**Plan hacia el objetivo:** llegar a confianza media → enseñar tu trabajo → entrar en la Convocatoria → proponerte a una necesidad de tu rol.

**Control de demo:** el interruptor «Simular mercado abierto» abre el mercado de invierno sin esperar a enero, para poder enseñar sus retos.

**Recorrido de la demo:** Álex empieza en **Promesa (120 pts)** sin estar convocado → marca 3 útiles, responde y publica un análisis → pide el aval de su etapa actual → sube a **Titular** y gana la insignia → se activa como disponible → **entra en la Convocatoria** → simula el mercado abierto y cumple «Actívate como disponible».

### Bloque 4 · Oportunidades ✅

Cierra el ciclo: **la confianza (Bloque 1) abre oportunidades**, y si no llegas, la página te dice qué hacer (Bloques 1 y 3).

| Idea | Cómo se ve en la demo | Por qué |
|---|---|---|
| **Tres tipos** | Necesidad de club · Oferta · Beca | Las necesidades son más ágiles que una oferta formal; las becas abren la puerta a nuevos profesionales |
| **Nivel de confianza mínimo** | Cada tarjeta dice qué nivel pide y si lo cumples | El club recibe menos candidaturas y más fiables |
| **«Qué te falta»** | Si no llegas: la acción concreta de tu perfil y el reto de La Temporada que te ayuda | Un «no» se convierte en un plan: es lo que hace volver al usuario |
| **Postular sin currículum** | Un clic: el club recibe tu perfil verificado | Ahorra tiempo a las dos partes |
| **Seguimiento** | Enviada → Vista por el club → Entrevista | El usuario sabe en qué punto está |
| **Mi situación** | Mi confianza, a cuántas puedo optar y el siguiente paso | Motivación clara para mejorar el perfil |

**Filtros:** texto (puesto, club, ciudad), rol, tipo y «Solo las que cumplo». Primero salen las de tu rol y las que cierran antes.

**Enlaces directos:** la Mesa de trabajo enlaza a `oportunidades.html#op1`, que se abre resaltada.

**Recorrido de la demo:** Álex puede optar a 3 de 6 → intenta proponerse a la de analista del CD Meseta Central → la tarjeta le dice qué le falta → solicita la beca (sin mínimo) y el club «ve» su perfil a los 3 s → consigue el aval → ya puede proponerse → en La Temporada se completa el último paso de su plan.

### Recorrido completo para la presentación (unos 5 minutos)

1. **Portada** (`index.html`): problema, las tres ideas y el ciclo.
2. **Mesa de trabajo:** Álex intenta proponerse a la necesidad de analista → le falta confianza.
3. **Mi perfil:** confianza básica (33 %) → *Pedir aval* a Laura → **media (50 %)** → aviso «Reto cumplido» y subida a **Titular**.
4. **Oportunidades:** ahora cumple → *Proponerme* → el club ve su perfil.
5. **La Temporada:** marca 3 útiles y responde en la Mesa → se activa como disponible → **entra en la Convocatoria**; con «Simular mercado abierto» se ven los retos de mercado.
6. **Reiniciar demo** para volver a empezar.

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
