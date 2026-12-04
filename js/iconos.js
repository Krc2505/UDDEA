/* ==========================================================
   iconos.js — Iconos SVG de la web
   Uso: icono("escudo")  → devuelve el <svg> como texto.
   Todos son de trazo (sin relleno) y toman el color del texto
   (currentColor), así se colorean con CSS.
   Para añadir uno: nombre → contenido del <svg> (24x24).
   ========================================================== */

const ICONOS = {
  // Navegación
  mesa: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>',
  red: '<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 19c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15 13.6c3 .1 6.5 1.8 6.5 5.4"/>',
  maletin: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>',
  trofeo: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6v4H9z"/>',
  mentor: '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/><path d="M12 14l-1.5 3L12 21l1.5-4z"/>',
  libro: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13M9 7h6"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',

  // Confianza
  escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  checkCirculo: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>',
  apreton: '<path d="M2 12l4-4 4 2 3-2 3 1 6 4"/><path d="M7 13l3 3a1.5 1.5 0 0 0 2.1 0l.4-.4M12 15.5l1 1a1.5 1.5 0 0 0 2.1 0l2.9-3"/><path d="M2 12v4h3M22 13v3h-3"/>',
  candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',

  // Mesa de trabajo
  diana: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  grafico: '<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
  pregunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
  flechas: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
  mensaje: '<path d="M4 5h16v11H9l-5 4V5z"/>',
  bombilla: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  marcador: '<path d="M6 3h12v18l-6-4-6 4V3z"/>',

  // Temporada
  estrella: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',
  rayo: '<path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/>',
  bandera: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  silbato: '<circle cx="9" cy="14" r="5"/><path d="M12.5 10.5L20 6v5h-5"/>',

  // Interfaz
  buscar: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  ubicacion: '<path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ojo: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 21h4"/>',
  obras: '<path d="M3 20h18M5 20l4-14h6l4 14M7.5 13h9M6.5 16.5h11"/>',
  reiniciar: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/>',
};

function icono(nombre, clase = "") {
  const contenido = ICONOS[nombre] || ICONOS.estrella;
  return `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${contenido}</svg>`;
}
