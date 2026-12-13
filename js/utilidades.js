/* ==========================================================
   utilidades.js — Funciones pequeñas que usan todas las páginas
   1. Texto (limpiar para buscar, escapar HTML, iniciales)
   2. Búsquedas en los datos (profesional, club, autor)
   3. Fechas (relativa y corta)
   4. Rutas y parámetros de la URL
   5. Piezas de HTML repetidas (avatar)
   6. Avisos flotantes
   ========================================================== */

/* 1. TEXTO ----------------------------------------------- */

// Ignora mayúsculas y tildes al buscar: "analisis" encuentra "Análisis"
// (función original del buscador de perfiles del equipo)
function limpiarTexto(texto) {
  if (!texto) return "";
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Escapa un texto antes de meterlo en HTML.
// IMPORTANTE: usarlo con todo lo que venga de datos o del usuario,
// así un "<script>" escrito en un formulario no se ejecuta.
function esc(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// "Álex Navarro" → "ÁN"
function iniciales(nombre) {
  return String(nombre || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("");
}

/* 2. BÚSQUEDAS EN LOS DATOS ------------------------------ */

function buscarProfesional(id) {
  return DATOS.profesionales.find((p) => p.id === id);
}

function buscarClub(id) {
  return DATOS.clubes.find((c) => c.id === id);
}

function buscarOportunidad(id) {
  return DATOS.oportunidades.find((o) => o.id === id);
}

// El usuario de la demo
function usuarioDemo() {
  return buscarProfesional("yo");
}

/* 3. FECHAS ---------------------------------------------- */

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function aFecha(iso) {
  // "2026-12-04" → fecha a mediodía (evita saltos por zona horaria)
  return new Date(`${iso}T12:00:00`);
}

// Días entre dos fechas ISO (positivo si b es posterior a a)
function diasEntre(a, b) {
  return Math.round((aFecha(b) - aFecha(a)) / 86400000);
}

// "hoy", "ayer", "hace 3 días", o fecha corta si es antigua
function fechaRelativa(iso) {
  const dias = diasEntre(iso, DATOS.hoy);
  if (dias <= 0) return "hoy";
  if (dias === 1) return "ayer";
  if (dias < 7) return `hace ${dias} días`;
  return fechaCorta(iso);
}

// "2026-12-12" → "12 dic"
function fechaCorta(iso) {
  const fecha = aFecha(iso);
  return `${fecha.getDate()} ${MESES[fecha.getMonth()]}`;
}

/* 4. RUTAS Y URL ----------------------------------------- */

// Las páginas de /pages están un nivel más abajo que index.html.
// Cada <body> indica dónde está la raíz: data-raiz="" o data-raiz="..".
function ruta(destino) {
  const raiz = document.body.dataset.raiz;
  return raiz ? `${raiz}/${destino}` : destino;
}

// Lee ?nombre=valor de la dirección
function parametro(nombre) {
  return new URLSearchParams(window.location.search).get(nombre);
}

/* 5. PIEZAS DE HTML -------------------------------------- */

// Avatar con iniciales. tamano: "s" | "" | "l" | "xl"
function avatarHTML(profesional, tamano = "", verificado = false) {
  const clases = ["avatar"];
  if (tamano) clases.push(`avatar--${tamano}`);
  if (verificado) clases.push("avatar--verificado");
  return `<span class="${clases.join(" ")}" aria-hidden="true">${esc(iniciales(profesional.nombre))}</span>`;
}

// Escudo de club con sus siglas
function escudoHTML(club, tamano = "") {
  const clases = ["avatar", "avatar--club"];
  if (tamano) clases.push(`avatar--${tamano}`);
  return `<span class="${clases.join(" ")}" aria-hidden="true">${esc(club.siglas)}</span>`;
}

/* 6. AVISOS FLOTANTES ------------------------------------ */

// avisar("Aval solicitado", "verificado")  → mensaje 4 segundos
function avisar(texto, tipo = "") {
  let zona = document.querySelector(".avisos");
  if (!zona) {
    zona = document.createElement("div");
    zona.className = "avisos";
    // role="status": los lectores de pantalla leen el aviso
    zona.setAttribute("role", "status");
    document.body.appendChild(zona);
  }

  const aviso = document.createElement("div");
  aviso.className = `aviso ${tipo ? `aviso--${tipo}` : ""}`;
  aviso.innerHTML = `${icono(tipo === "verificado" ? "checkCirculo" : "estrella")}<span>${esc(texto)}</span>`;
  zona.appendChild(aviso);

  setTimeout(() => aviso.remove(), 4000);
}
