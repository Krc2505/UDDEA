/* ==========================================================
   layout.js — Cabecera, pie y banner comunes
   ----------------------------------------------------------
   Antes la cabecera y el pie estaban copiados en 8 páginas.
   Ahora cada página solo pone dos marcadores:

     <div data-layout="cabecera"></div>
     ...contenido...
     <div data-layout="pie"></div>

   y este archivo los rellena. Para cambiar el menú, se toca
   SOLO aquí.

   El <body> de cada página indica:
     data-raiz=""   o  data-raiz=".."   (dónde está index.html)
     data-pagina="feed" | "red" | ...   (marca el enlace activo)
     data-modo="app" | "publico"        (menú de la plataforma
                                          o de la portada)
   ========================================================== */

// Menú principal de la plataforma
const MENU_APP = [
  { id: "feed", texto: "Mesa de trabajo", destino: "pages/feed.html", icono: "mesa" },
  { id: "red", texto: "Red", destino: "pages/perfiles.html", icono: "red" },
  { id: "oportunidades", texto: "Oportunidades", destino: "pages/oportunidades.html", icono: "maletin" },
  { id: "temporada", texto: "La Temporada", destino: "pages/temporada.html", icono: "trofeo" },
];

// Submenú "Más" (apartados secundarios)
const MENU_MAS = [
  { id: "mentoria", texto: "Mentoría", destino: "pages/mentoria.html", icono: "mentor" },
  { id: "formacion", texto: "Formación", destino: "pages/formacion.html", icono: "libro" },
  { id: "encuentros", texto: "Encuentros", destino: "pages/encuentros.html", icono: "calendario" },
];

// Menú de la portada pública (anclas dentro de index.html)
const MENU_PUBLICO = [
  { texto: "La idea", destino: "#ideas" },
  { texto: "Cómo funciona", destino: "#ciclo" },
  { texto: "Para quién", destino: "#para-quien" },
];

document.addEventListener("DOMContentLoaded", () => {
  pintarLayout();
  iniciarMenuMovil();
  iniciarBannerDemo();
  // Si quedaron solicitudes de aval pendientes, se responden ahora (demo)
  if (typeof Confianza !== "undefined") Confianza.procesarPendientes();
  if (typeof Candidaturas !== "undefined") Candidaturas.procesar();
  // Retos de La Temporada que se acaban de cumplir (Bloque 3)
  if (typeof Temporada !== "undefined") {
    Temporada.sincronizar();
    window.addEventListener("estado:cambio", () => Temporada.sincronizar());
  }
});

function pintarLayout() {
  const cabecera = document.querySelector('[data-layout="cabecera"]');
  const pie = document.querySelector('[data-layout="pie"]');
  if (cabecera) cabecera.outerHTML = bannerHTML() + cabeceraHTML();
  if (pie) pie.outerHTML = pieHTML();
}

/* BANNER: deja claro que es un prototipo con datos ficticios */
function bannerHTML() {
  return `
    <div class="banner-demo">
      <span><strong>Prototipo UDDEA</strong> · Propuesta de estudiantes UAX · Todos los datos son ficticios</span>
      <button type="button" data-accion="reiniciar-demo">Reiniciar demo</button>
    </div>`;
}

/* CABECERA */
function cabeceraHTML() {
  const { pagina, modo } = document.body.dataset;
  const enlace = (item) => {
    const actual = item.id === pagina ? ' aria-current="page"' : "";
    return `<li><a href="${ruta(item.destino)}"${actual}>${icono(item.icono)}${item.texto}</a></li>`;
  };

  let navegacion;
  let acciones;

  if (modo === "publico") {
    navegacion = MENU_PUBLICO.map((item) => `<li><a href="${item.destino}">${item.texto}</a></li>`).join("");
    acciones = `<a class="btn" href="${ruta("pages/feed.html")}">Entrar a la demo ${icono("flecha")}</a>`;
  } else {
    const masAbierto = MENU_MAS.some((item) => item.id === pagina);
    navegacion = `
      ${MENU_APP.map(enlace).join("")}
      <li>
        <details class="nav-mas"${masAbierto ? " open" : ""}>
          <summary>Más</summary>
          <ul>${MENU_MAS.map(enlace).join("")}</ul>
        </details>
      </li>`;
    const yo = usuarioDemo();
    const esMiPerfil = pagina === "perfil" && !parametro("id");
    acciones = `
      <a class="usuario-chip" href="${ruta("pages/perfil.html")}"${esMiPerfil ? ' aria-current="page"' : ""}>
        ${avatarHTML(yo, "s")}
        <span>${esc(yo.nombre.split(" ")[0])}</span>
      </a>`;
  }

  return `
    <header class="site-header" id="cabecera">
      <div class="site-header__dentro">
        <a class="logo-hibrido" href="${ruta("index.html")}">
          <img src="${ruta("assets/images/logo_s.png")}" alt="" width="38" height="32">
          <span class="logo-texto">UDDEA</span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu-principal">
          ${icono("menu")}
        </button>
        <nav class="main-nav" id="menu-principal" aria-label="Principal">
          <ul>${navegacion}</ul>
        </nav>
        <div class="header-actions">${acciones}</div>
      </div>
    </header>`;
}

/* PIE */
function pieHTML() {
  const lista = (items) =>
    items.map((item) => `<li><a href="${ruta(item.destino)}">${item.texto}</a></li>`).join("");

  return `
    <footer class="site-footer">
      <div class="site-footer__dentro">
        <div>
          <strong>UDDEA</strong>
          <p>La red de confianza de los profesionales del fútbol: trayectorias verificadas, necesidades reales de los clubes y una temporada que premia la constancia.</p>
          <p>Contacto: <a href="mailto:info@uddea.es">info@uddea.es</a></p>
        </div>
        <div>
          <h2>Plataforma</h2>
          <ul>${lista(MENU_APP)}</ul>
        </div>
        <div>
          <h2>Comunidad</h2>
          <ul>
            ${lista(MENU_MAS)}
            <li><a href="${ruta("index.html")}">Portada pública</a></li>
          </ul>
        </div>
      </div>
      <p class="site-footer__legal">Prototipo académico · ULab UDDEA 2026-27 · Universidad Alfonso X el Sabio</p>
    </footer>`;
}

/* MENÚ MÓVIL (lógica original del equipo, adaptada) */
function iniciarMenuMovil() {
  const cabecera = document.getElementById("cabecera");
  const boton = document.querySelector(".menu-toggle");
  if (!cabecera || !boton) return;

  function cambiarEstado(abierto) {
    boton.setAttribute("aria-expanded", String(abierto));
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    boton.innerHTML = icono(abierto ? "cerrar" : "menu");
    cabecera.classList.toggle("menu-abierto", abierto);
  }

  boton.addEventListener("click", () => {
    cambiarEstado(boton.getAttribute("aria-expanded") !== "true");
  });

  // Escape cierra el menú; solo actúa si está abierto
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && cabecera.classList.contains("menu-abierto")) {
      cambiarEstado(false);
      boton.focus();
    }
  });

  cabecera.querySelectorAll(".main-nav a").forEach((enlace) => {
    enlace.addEventListener("click", () => cambiarEstado(false));
  });
}

/* BOTÓN "REINICIAR DEMO" */
function iniciarBannerDemo() {
  const boton = document.querySelector('[data-accion="reiniciar-demo"]');
  if (!boton) return;
  boton.addEventListener("click", () => {
    Estado.reiniciar();
    window.location.reload();
  });
}
