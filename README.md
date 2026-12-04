# UDDEA · La red de confianza del fútbol profesional

Prototipo de la comunidad digital de **UDDEA** para profesionales del fútbol: directores deportivos, scouts y analistas, entrenadores y coordinadores, y nuevos profesionales.

Proyecto del reto **ULab UDDEA 2026-27** (Universidad Alfonso X el Sabio), asignatura **Informática 2**.

> **Estado:** versión **0.7 · Bloques 0 a 4 terminados**. Prototipo completo de las tres ideas (Trayectoria verificada, Mesa de trabajo y La Temporada) más Oportunidades. Mentoría, Formación y Encuentros quedan como extra. Recorrido de 5 minutos en [`docs/DISENO_FUNCIONAL.md`](docs/DISENO_FUNCIONAL.md#recorrido-completo-para-la-presentación-unos-5-minutos). Detalle en [`CHANGELOG.md`](CHANGELOG.md).

---

## La propuesta en 30 segundos

| Idea | Qué aporta |
|---|---|
| **Trayectoria verificada** | Cada etapa de una carrera la avala quien estuvo allí y la confirma el club. |
| **Mesa de trabajo** | Un feed solo con lo que sirve para trabajar: necesidades de clubes, ofertas, análisis y preguntas. |
| **La Temporada** | Retos organizados como una temporada de fútbol que convierten la constancia en visibilidad ante los clubes. |

Las tres forman un ciclo: **participas → ganas confianza → te ven los clubes → llegan oportunidades**. Todo el detalle está en [`docs/DISENO_FUNCIONAL.md`](docs/DISENO_FUNCIONAL.md).

---

## Estado por bloques

| Bloque | Qué incluye | Estado |
|:-:|---|:-:|
| 0 | Base común, portada pública, Red | ✅ |
| 1 | Perfil con trayectoria verificada | ✅ |
| 2 | Mesa de trabajo | ✅ |
| 3 | La Temporada | ✅ |
| 4 | Oportunidades | ✅ |
| Extra | Mentoría, Formación, Encuentros | ⏳ |

✅ hecho · 🟡 en progreso · ⏳ pendiente

---

## Cómo verlo

**Opción 1: doble clic** en `index.html`. Todo funciona así, también los datos (no se usa `fetch`).

**Opción 2: servidor local** (opcional):

```bash
cd uddea-web
python -m http.server 8000
```

y abre `http://localhost:8000`.

**Opción 3: en internet con GitHub Pages**, para compartir un enlace con UDDEA o la profesora:

1. En GitHub: **Settings** → **Pages**.
2. En *Build and deployment*, **Source**: *Deploy from a branch*.
3. **Branch**: `main` y carpeta `/ (root)` → **Save**.
4. En uno o dos minutos aparece la dirección de la web en esa misma pantalla.

> Con una cuenta gratuita de GitHub, Pages solo funciona si el repositorio es **público**. Si es privado, hay que hacerlo público o usar una cuenta con plan de pago (por ejemplo, la que da el pack de estudiante, si lo tenéis activado).

> La demo recuerda lo que haces (avales, retos…) en tu navegador. El botón **Reiniciar demo** de la barra superior lo borra todo y la deja como al principio.

---

## Tecnologías

- **HTML5** semántico y accesible.
- **CSS3** con variables, Flexbox y Grid. Sin frameworks.
- **JavaScript** puro, cargado con `defer`.
- **localStorage** para la memoria de la demo.
- **Git y GitHub** para el trabajo en equipo.

Sin dependencias ni paso de compilación.

---

## Estructura del repositorio

```
uddea-web/
├── index.html                 Portada pública (propuesta de valor)
├── pages/
│   ├── feed.html              Mesa de trabajo           ✅
│   ├── perfil.html            Perfil verificado         ✅
│   ├── perfiles.html          Red de profesionales      ✅
│   ├── oportunidades.html     Oportunidades             ✅
│   ├── temporada.html         La Temporada              ✅
│   ├── mentoria.html          Extra
│   ├── formacion.html         Extra
│   └── encuentros.html        Extra
├── css/
│   ├── base.css               Variables (colores, espacios…), reset, globales
│   ├── layout.css             Cabecera, pie, contenedores, rejillas, responsive
│   ├── components.css         Botones, chips, tarjetas, avatar, insignias, diálogo…
│   ├── perfil.css             Solo para perfil.html
│   ├── feed.css               Solo para feed.html
│   ├── temporada.css          Solo para temporada.html
│   ├── oportunidades.css      Solo para oportunidades.html
│   └── portada.css            Solo para index.html
├── js/
│   ├── iconos.js              Iconos SVG
│   ├── datos.js               Datos de ejemplo de todo el prototipo
│   ├── estado.js              Memoria de la demo (localStorage)
│   ├── utilidades.js          Funciones comunes (buscar, fechas, avisos…)
│   ├── confianza.js           Regla de confianza, avales y perfil efectivo
│   ├── candidaturas.js        Proponerse a oportunidades (pide nivel de confianza)
│   ├── temporada.js           Retos, puntos, niveles, Convocatoria y plan de carrera
│   ├── layout.js              Pinta cabecera, pie y banner en todas las páginas
│   └── paginas/
│       ├── red.js             Lógica de la Red
│       ├── perfil.js          Lógica del perfil
│       ├── feed.js            Lógica de la Mesa de trabajo
│       ├── temporada.js       Página de La Temporada
│       └── oportunidades.js   Página de Oportunidades
├── assets/images/             Logo e imagen de portada
├── docs/
│   ├── DISENO_FUNCIONAL.md    Qué hace la plataforma y plan por bloques
│   ├── ARQUITECTURA.md        Cómo está construida
│   └── GUIA_GIT.md            Guía de Git y GitHub
├── CONTRIBUTING.md            Cómo colaborar
├── CHANGELOG.md               Historial de versiones
└── README.md
```

---

## Paleta

Definida en `css/base.css`. **Cada idea tiene su color**, y se usa siempre la variable:

| Variable | Valor | Uso |
|---|---|---|
| `--marca-700` | `#125B65` | Color principal (logo de UDDEA) |
| `--marca-300` | `#81BCC0` | Curva clara del logo, detalles |
| `--verificado` | `#1E7A4F` | Trayectoria verificada, avales |
| `--temporada` | `#F2A93B` | La Temporada, retos, botones destacados |
| `--temporada-texto` | `#8A5A00` | Texto en tonos de temporada (legible) |

Tabla completa y significado de cada color en [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md).

---

## Documentación

| Documento | Para qué sirve |
|---|---|
| [`docs/DISENO_FUNCIONAL.md`](docs/DISENO_FUNCIONAL.md) | Reto, propuesta de valor, mapa de páginas y plan por bloques |
| [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) | Cómo está construida la web y dónde tocar cada cosa |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Ramas, commits, convenciones y revisión |
| [`docs/GUIA_GIT.md`](docs/GUIA_GIT.md) | Guía de Git y GitHub paso a paso |
| [`CHANGELOG.md`](CHANGELOG.md) | Qué cambió en cada versión |

---

## Equipo y contacto

- **Equipo:** [nombres de los integrantes]
- **Empresa:** UDDEA · [info@uddea.es](mailto:info@uddea.es)
