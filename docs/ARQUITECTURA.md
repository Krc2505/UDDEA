# Arquitectura de la web

Cómo está construido el prototipo y dónde tocar cada cosa. Si es tu primera vez en el código, lee esto entero una vez.

---

## 1. Visión general

Web **estática**: HTML, CSS y JavaScript, sin servidor ni base de datos. Los datos de ejemplo viven en un archivo JavaScript y lo que hace el usuario se guarda en su navegador.

```mermaid
flowchart LR
  H["Página HTML<br/>solo su contenido propio"] --> L["layout.js<br/>cabecera, pie y banner"]
  D["datos.js<br/>datos de ejemplo"] --> P["paginas/*.js<br/>lógica de cada página"]
  E["estado.js<br/>memoria de la demo"] <--> P
  U["utilidades.js + iconos.js"] --> L
  U --> P
  P --> H
```

### Tres decisiones del Bloque 0 (y por qué)

| Decisión | Antes | Ahora | Por qué |
|---|---|---|---|
| **Datos en `.js`** | `data/datos.json` cargado con `fetch` | `js/datos.js` cargado con `<script>` | `fetch` falla al abrir la página con doble clic (`file://`). Con `<script>` funciona siempre, también en GitHub Pages |
| **Cabecera y pie compartidos** | Copiados a mano en 8 páginas | Los pinta `js/layout.js` | Un cambio de menú se hace en un solo sitio |
| **Memoria de la demo** | No existía | `js/estado.js` con `localStorage` | Lo que hace el usuario (pedir un aval, completar un reto) se mantiene al cambiar de página |

---

## 2. Plantilla de una página

Todas las páginas de `pages/` tienen esta forma:

```html
<head>
  ...
  <link rel="stylesheet" href="../css/base.css">
  <link rel="stylesheet" href="../css/layout.css">
  <link rel="stylesheet" href="../css/components.css">
  <!-- Orden importante -->
  <script src="../js/iconos.js" defer></script>
  <script src="../js/datos.js" defer></script>
  <script src="../js/estado.js" defer></script>
  <script src="../js/utilidades.js" defer></script>
  <script src="../js/confianza.js" defer></script>
  <script src="../js/temporada.js" defer></script>
  <script src="../js/candidaturas.js" defer></script>
  <script src="../js/layout.js" defer></script>
  <script src="../js/paginas/LA-PAGINA.js" defer></script>   <!-- si tiene lógica -->
</head>

<body data-raiz=".." data-pagina="red" data-modo="app">
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <div data-layout="cabecera"></div>      <!-- lo rellena layout.js -->

  <main id="contenido">
    <div class="contenedor">
      <header class="cabecera-pagina"> ... título de la página ... </header>
      ... contenido propio ...
    </div>
  </main>

  <div data-layout="pie"></div>           <!-- lo rellena layout.js -->
</body>
```

### Los atributos del `<body>`

| Atributo | Valores | Para qué |
|---|---|---|
| `data-raiz` | `""` (index) o `".."` (pages) | Construir rutas correctas desde cualquier carpeta (`ruta("pages/feed.html")`) |
| `data-pagina` | `feed`, `red`, `perfil`, `oportunidades`, `temporada`, `mentoria`, `formacion`, `encuentros`, `portada` | Marcar en el menú la página actual |
| `data-modo` | `app` o `publico` | Menú de la plataforma o menú de la portada |

### ¿Por qué el orden de los scripts importa?

Con `defer`, los scripts se ejecutan **en el orden en que aparecen** y cuando el HTML ya está cargado. Cada archivo usa lo que definen los anteriores: `layout.js` usa `icono()` (de `iconos.js`), `DATOS` (de `datos.js`) y `ruta()` (de `utilidades.js`). Si se cambia el orden, aparecen errores del tipo *`icono is not defined`*.

---

## 3. CSS

| Archivo | Contiene | Se carga en |
|---|---|---|
| `base.css` | Variables, reset, estilos globales, foco, accesibilidad | Todas |
| `layout.css` | Banner, cabecera, menú móvil, contenedores, rejillas, pie, responsive | Todas |
| `components.css` | Botones, chips, etiquetas, tarjetas, avatar, sello, insignias, progreso, formularios, tarjeta de perfil, «en construcción», avisos, estado vacío | Todas |
| `portada.css` | Secciones de la portada pública | Solo `index.html` |
| `perfil.css` | Cabecera de perfil, línea de tiempo, panel de confianza | Solo `perfil.html` |
| `feed.css` | Publicar, filtros, publicaciones, respuestas, columnas laterales | Solo `feed.html` |
| `temporada.css` | Cabecera de nivel, calendario de fases, plan, retos, Convocatoria, recursos | Solo `temporada.html` |
| `oportunidades.css` | Mi situación, tarjetas, requisito y «qué te falta», seguimiento | Solo `oportunidades.html` |

### Colores: cada idea tiene el suyo

| Variable | Valor | Significado |
|---|---|---|
| `--marca-900` / `--marca-700` / `--marca-500` / `--marca-300` / `--marca-100` / `--marca-50` | `#0B3C43` → `#F1F8F8` | Escala del color de UDDEA (sacada del logo) |
| `--verificado`, `--verificado-suave` | `#1E7A4F`, `#E6F4EC` | **Trayectoria verificada**: avales, sellos |
| `--temporada`, `--temporada-texto`, `--temporada-suave` | `#F2A93B`, `#8A5A00`, `#FDF3E1` | **La Temporada**: retos, trofeos, botones destacados |
| `--tipo-necesidad` … `--tipo-evento` | varios | Etiqueta de cada tipo de publicación de la **Mesa de trabajo** |
| `--gris-900` … `--gris-100` | `#1F2937` → `#F3F4F6` | Textos, bordes, fondos |

`--temporada` (`#F2A93B`) es un relleno: **no sirve como color de texto sobre blanco** porque no se lee bien. Para texto se usa `--temporada-texto`.

Las variables antiguas (`--color-primario`, `--color-texto-claro`…) siguen existiendo como alias, para no romper nada.

### Escalas

- **Espacios:** `--e-1` (4 px) a `--e-8` (64 px). Usar siempre la escala, no píxeles sueltos.
- **Radios:** `--r-s`, `--r-m`, `--r-l`, `--r-pildora`.
- **Sombras:** `--sombra-s`, `--sombra-m`, `--sombra-l`.
- **Texto:** `--texto-xs` a `--texto-3xl`.

### Clases de maquetación útiles

| Clase | Qué hace |
|---|---|
| `.contenedor` | Ancho máximo centrado con margen lateral |
| `.cabecera-pagina` | Bloque de título de cada página |
| `.app-grid` | 3 columnas: lateral · contenido · lateral (Mesa de trabajo) |
| `.grid-2` | Contenido + columna lateral |
| `.rejilla` | Tarjetas que se colocan solas según el ancho |
| `.pila` | Elementos uno debajo de otro con separación uniforme |

### Responsive

Puntos de corte: **1100 px** (la columna derecha de `.app-grid` baja), **900 px** (menú móvil, todo a una columna) y **520 px** (márgenes más pequeños).

---

## 4. JavaScript

| Archivo | Qué define | Lo usan |
|---|---|---|
| `iconos.js` | `icono(nombre)` → `<svg>` | Todos |
| `datos.js` | `DATOS` (clubes, profesionales, publicaciones, oportunidades, temporada…) | Todos |
| `estado.js` | `Estado.leer()`, `Estado.actualizar(fn)`, `Estado.reiniciar()` | Páginas con acciones |
| `utilidades.js` | `limpiarTexto`, `esc`, `iniciales`, `buscarProfesional`, `buscarClub`, `fechaRelativa`, `ruta`, `parametro`, `avatarHTML`, `escudoHTML`, `avisar` | Todos |
| `confianza.js` | `Confianza.perfil(id)`, `Confianza.calcular(p)`, `Confianza.candidatos`, `Confianza.pedirAval`, `Confianza.avalar`… e `insigniaConfianza(resultado)` | Red, perfil y siguientes bloques |
| `layout.js` | Pinta banner, cabecera y pie; menú móvil; botón «Reiniciar demo»; responde avales pendientes | Todas las páginas |
| `paginas/perfil.js` | Perfil: cabecera, trayectoria, panel de confianza, ventana de pedir aval | `perfil.html` |
| `candidaturas.js` | `Candidaturas.requisito(id)`, `Candidaturas.postular(id)`, `Candidaturas.enviada(id)`, `Candidaturas.de(id)`, `Candidaturas.procesar()` (demo: el club ve el perfil a los 3 s) | Mesa, Oportunidades, La Temporada y `layout.js` |
| `paginas/oportunidades.js` | Oportunidades: mi situación, filtros, requisito y «qué te falta», postular, seguimiento, enlaces `#op1` | `oportunidades.html` |
| `temporada.js` | `Temporada.resumen()`, `Temporada.retos()`, `Temporada.convocatoria()`, `Temporada.plan()`, `Temporada.sincronizar()`, `Temporada.simularMercado()` | Temporada, Mesa, perfil y `layout.js` |
| `paginas/temporada.js` | Página de La Temporada | `temporada.html` |
| `paginas/feed.js` | Mesa de trabajo: relevancia, filtros, publicar, útil, guardar, responder, apuntarse, proponerse | `feed.html` |
| `paginas/red.js` | Buscador, filtro por rol y «solo disponibles» de la Red | `perfiles.html` |

### Reglas

1. **Escapar siempre** lo que venga de datos o del usuario antes de meterlo en HTML: `${esc(texto)}`. Así un `<script>` escrito en un formulario se muestra como texto y no se ejecuta.
2. **Comprobar que los elementos existen** antes de usarlos (`if (!lista) return;`).
3. Cada página con lógica tiene **su propio archivo** en `js/paginas/`.
4. Todo empieza dentro de `document.addEventListener("DOMContentLoaded", ...)`.

### Trayectoria verificada (`confianza.js`)

La regla completa está en [`DISENO_FUNCIONAL.md`](DISENO_FUNCIONAL.md#bloque-1--trayectoria-verificada-). En código:

```js
const p = Confianza.perfil("p3");    // datos + lo que hizo el usuario (avales, disponible…)
const c = Confianza.calcular(p);     // { nivel, nombre, porcentaje, puntos, maximo, etapas: [...] }
insigniaConfianza(c);                // <span> "Confianza alta" para cualquier tarjeta
```

**Usad siempre `Confianza.perfil(id)` y no `buscarProfesional(id)`** cuando haya que mostrar avales o el estado de alguien: `buscarProfesional` devuelve los datos de partida, sin lo que el usuario ha hecho en la demo.

### La Temporada (`temporada.js`): retos que se cumplen solos

Ningún reto tiene un botón de «completar». Cada `accion` de `DATOS.temporada.retos` tiene una comprobación en `comprobar(reto)` que mira el Estado: por ejemplo, `marcar_util` cuenta `estado.utiles.length`. Para añadir un reto nuevo:

1. Añadirlo en `js/datos.js` con una `accion` nueva.
2. Añadir su comprobación en `comprobar()` y su destino en `DONDE` (`js/temporada.js`).

`layout.js` llama a `Temporada.sincronizar()` al cargar cada página y cada vez que cambia el Estado. Si hay retos recién cumplidos, los guarda en `retos_completados` y muestra el aviso (puntos, insignia, recurso y, si toca, subida de nivel). Los puntos **no se guardan**: se calculan siempre a partir de los retos cumplidos, así nunca se descuadran.

### Repintar sin perder lo escrito (Mesa de trabajo)

La Mesa tiene formularios (publicar, responder). Si se volviera a pintar toda la lista al marcar «Útil», se borraría lo que el usuario estuviera escribiendo en otra respuesta. Por eso `feed.js` repinta **solo la tarjeta afectada** (`repintarTarjeta(id)`) y las columnas laterales, que no tienen campos de texto.

### Memoria de la demo (`estado.js`)

```js
const estado = Estado.leer();                         // leer
Estado.actualizar((e) => { e.puntos += 40; });         // cambiar y guardar
window.addEventListener("estado:cambio", repintar);   // reaccionar a cambios
```

Campos: `perfil`, `avales_pedidos`, `avales_dados` (Bloque 1), `utiles`, `respuestas`, `publicaciones_nuevas`, `guardados`, `inscripciones` (Bloque 2), `retos_completados`, `mercado_simulado` (Bloque 3) y `candidaturas` (Bloque 4).

Si `localStorage` no está disponible (algunos modos privados), la demo funciona igual pero se olvida al recargar.

---

## 5. Datos

El modelo completo está explicado en [`DISENO_FUNCIONAL.md`](DISENO_FUNCIONAL.md#6-datos-de-ejemplo) y comentado en [`js/datos.js`](../js/datos.js).

`DATOS.hoy` fija la fecha de la demo (`2026-12-04`) para que textos como «hace 2 días» no cambien con el paso del tiempo.

---

## 6. Accesibilidad

- Enlace «Saltar al contenido» en todas las páginas.
- Foco visible al navegar con teclado (`:focus-visible`).
- Menú móvil con `aria-expanded` y `aria-controls`; se cierra con `Escape`.
- Submenú «Más» con `<details>`: funciona sin JavaScript y con teclado.
- Página actual marcada con `aria-current="page"`.
- Avisos flotantes con `role="status"` (los lee el lector de pantalla).
- Contador de resultados de la Red con `aria-live="polite"`.
- Iconos decorativos con `aria-hidden="true"`.
- Avatares con iniciales: no se usan fotos de personas.
- Animaciones reducidas si el sistema lo pide (`prefers-reduced-motion`).

---

## 7. Pendientes técnicos

| Tema | Detalle | Cuándo |
|---|---|:-:|
| Sin JavaScript no hay cabecera | Aceptable en un prototipo; en producción la cabecera iría en el HTML | — |
| `assets/icons/` vacío | Los iconos están en `iconos.js`; se puede borrar la carpeta | Cuando se quiera |
