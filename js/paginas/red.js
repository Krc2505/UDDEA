/* ==========================================================
   red.js — Directorio de profesionales (pages/perfiles.html)
   Buscador + filtro por rol + "solo disponibles".
   Basado en el buscador y el filtro por rol originales del
   equipo (PR #1), ahora con los datos de js/datos.js.

   Admite filtros desde la URL:
     perfiles.html?q=scout        → texto ya escrito
     perfiles.html?rol=Scouting   → rol ya elegido
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-perfiles");
  const buscador = document.getElementById("buscar");
  const selectorRol = document.getElementById("filtro-rol");
  const botonDisponibles = document.getElementById("filtro-disponibles");
  const contador = document.getElementById("contador-resultados");
  if (!lista) return;

  // Opciones del selector a partir de los roles de los datos
  selectorRol.innerHTML =
    '<option value="todos">Todos los roles</option>' +
    DATOS.roles.map((rol) => `<option value="${esc(rol)}">${esc(rol)}</option>`).join("");

  // Filtros que vienen en la URL
  buscador.value = parametro("q") || "";
  if (parametro("rol")) selectorRol.value = parametro("rol");

  // El usuario de la demo no aparece en su propio directorio
  const profesionales = DATOS.profesionales.filter((p) => p.id !== "yo");

  function filtrar() {
    const texto = limpiarTexto(buscador.value.trim());
    const rol = selectorRol.value;
    const soloDisponibles = botonDisponibles.getAttribute("aria-pressed") === "true";

    const resultado = profesionales.filter((p) => {
      const club = buscarClub(p.club);
      const coincideTexto = [p.nombre, p.rol, club.nombre, p.ciudad, ...p.competencias]
        .some((campo) => limpiarTexto(campo).includes(texto));
      const coincideRol = rol === "todos" || p.rol === rol;
      const coincideDisponible = !soloDisponibles || p.disponible;
      return coincideTexto && coincideRol && coincideDisponible;
    });

    pintar(resultado);
  }

  function pintar(resultado) {
    contador.textContent = `${resultado.length} ${resultado.length === 1 ? "profesional" : "profesionales"}`;

    if (resultado.length === 0) {
      lista.innerHTML = '<p class="vacio">No hay profesionales con esos filtros. Prueba con otro rol o texto.</p>';
      return;
    }

    lista.innerHTML = resultado.map(tarjetaPerfil).join("");
  }

  function tarjetaPerfil(base) {
    // Perfil "efectivo": incluye los avales que el usuario haya dado
    const p = Confianza.perfil(base.id);
    const club = buscarClub(p.club);
    const confianza = Confianza.calcular(p);
    const avaladas = confianza.etapas.filter((etapa) => etapa.avales.length > 0).length;
    const total = confianza.etapas.length;

    return `
      <a class="perfil-card" href="perfil.html?id=${esc(p.id)}">
        <div class="perfil-card__cabecera">
          ${avatarHTML(p, "l", confianza.nivel >= 2)}
          <div>
            <h3>${esc(p.nombre)}</h3>
            <p class="perfil-card__rol">${esc(p.rol)}</p>
            <p class="perfil-card__club">${esc(club.nombre)} · ${esc(p.ciudad)}</p>
          </div>
        </div>
        <ul class="chips">
          ${p.competencias.slice(0, 2).map((c) => `<li class="chip">${esc(c)}</li>`).join("")}
        </ul>
        <div class="perfil-card__pie">
          ${insigniaConfianza(confianza)}
          <span class="texto-secundario">${avaladas}/${total} ${total === 1 ? "etapa avalada" : "etapas avaladas"}</span>
          ${p.disponible ? `<span class="insignia">${icono("rayo")} Disponible</span>` : ""}
          ${p.mentor ? `<span class="insignia insignia--verificado">${icono("mentor")} Mentor/a</span>` : ""}
        </div>
      </a>`;
  }

  // Eventos
  buscador.addEventListener("input", filtrar);
  selectorRol.addEventListener("change", filtrar);
  botonDisponibles.addEventListener("click", () => {
    const activo = botonDisponibles.getAttribute("aria-pressed") === "true";
    botonDisponibles.setAttribute("aria-pressed", String(!activo));
    filtrar();
  });
  document.getElementById("form-red").addEventListener("submit", (evento) => {
    evento.preventDefault();
    filtrar();
  });

  filtrar();
});
