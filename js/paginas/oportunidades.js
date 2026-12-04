/* ==========================================================
   oportunidades.js — Oportunidades (pages/oportunidades.html)
   Bloque 4: cierra el ciclo confianza → oportunidad.

   1. Mi situación: confianza actual y a cuántas puedo optar
   2. Filtros: texto, rol, tipo y "solo las que cumplo"
   3. Tarjetas: requisito de confianza y, si no llego,
      QUÉ ME FALTA y cómo conseguirlo (Bloque 1 y Bloque 3)
   4. Postular en un clic y seguimiento de candidaturas

   Admite enlaces directos: oportunidades.html#op1
   ========================================================== */

const TIPOS_OPORTUNIDAD = {
  necesidad: { nombre: "Necesidad de club", accion: "Proponerme", icono: "diana" },
  oferta: { nombre: "Oferta", accion: "Postular", icono: "maletin" },
  beca: { nombre: "Beca", accion: "Solicitar beca", icono: "libro" },
};

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-oportunidades");
  if (!lista) return;

  const situacion = document.getElementById("mi-situacion");
  const misCandidaturas = document.getElementById("mis-candidaturas");
  const contador = document.getElementById("contador-oportunidades");
  const buscador = document.getElementById("buscar-oportunidad");
  const selectorRol = document.getElementById("filtro-rol-op");
  const zonaTipos = document.getElementById("filtro-tipo-op");
  const botonCumplo = document.getElementById("filtro-cumplo");

  let tipo = "todas";
  // Oportunidad a resaltar si se llega con un enlace directo (#op1)
  let destacada = window.location.hash.replace("#", "");
  window.addEventListener("hashchange", () => {
    destacada = window.location.hash.replace("#", "");
    pintarLista();
    document.getElementById(destacada)?.scrollIntoView({ block: "center" });
  });

  selectorRol.innerHTML =
    '<option value="todos">Todos los roles</option>' +
    DATOS.roles.map((rol) => `<option value="${esc(rol)}">${esc(rol)}</option>`).join("");

  /* ---------- 1. MI SITUACIÓN ---------- */

  function pintarSituacion() {
    const yo = Confianza.perfil("yo");
    const c = Confianza.calcular(yo);
    const cumplo = DATOS.oportunidades.filter((op) => Candidaturas.requisito(op.id).cumple).length;
    const paso = Confianza.siguientePaso(yo);

    situacion.innerHTML = `
      <div class="mi-situacion__dato">
        <span class="antetitulo">Tu confianza</span>
        ${insigniaConfianza(c)}
        <span class="texto-secundario">${c.porcentaje} %</span>
      </div>
      <div class="mi-situacion__dato">
        <span class="antetitulo">Puedes optar a</span>
        <strong>${cumplo} de ${DATOS.oportunidades.length}</strong>
      </div>
      <div class="mi-situacion__dato">
        <span class="antetitulo">Candidaturas</span>
        <strong>${Estado.leer().candidaturas.length}</strong>
      </div>
      ${paso ? `
      <a class="mi-situacion__paso" href="perfil.html">
        ${icono("flecha")} <span><strong>Para optar a más:</strong> ${esc(paso.texto)}</span>
      </a>` : ""}`;
  }

  /* ---------- 2. FILTROS ---------- */

  function pintarTipos() {
    const opciones = [["todas", "Todas"], ["necesidad", "Necesidades"], ["oferta", "Ofertas"], ["beca", "Becas"]];
    zonaTipos.innerHTML = opciones.map(([id, texto]) =>
      `<button class="chip" type="button" data-tipo="${id}" aria-pressed="${id === tipo}">${texto}</button>`).join("");
  }

  function filtradas() {
    const texto = limpiarTexto(buscador.value.trim());
    const rol = selectorRol.value;
    const soloCumplo = botonCumplo.getAttribute("aria-pressed") === "true";
    const miRol = buscarProfesional("yo").rol;

    return DATOS.oportunidades
      .filter((op) => {
        const club = buscarClub(op.club);
        const coincideTexto = [op.puesto, club.nombre, op.ciudad, op.rol].some((c) => limpiarTexto(c).includes(texto));
        return coincideTexto &&
          (rol === "todos" || op.rol === rol) &&
          (tipo === "todas" || op.tipo === tipo) &&
          (!soloCumplo || Candidaturas.requisito(op.id).cumple);
      })
      // Primero las de mi rol, luego las que cierran antes
      .sort((a, b) => (b.rol === miRol) - (a.rol === miRol) || a.fecha_limite.localeCompare(b.fecha_limite));
  }

  /* ---------- 3. TARJETAS ---------- */

  function requisitoHTML(op) {
    const req = Candidaturas.requisito(op.id);
    if (req.minimo === 0) {
      return `<div class="requisito-caja requisito-caja--ok">${icono("checkCirculo")}
        <div><strong>Sin nivel mínimo de confianza</strong><span>Abierta a nuevos profesionales.</span></div></div>`;
    }
    if (req.cumple) {
      return `<div class="requisito-caja requisito-caja--ok">${icono("checkCirculo")}
        <div><strong>Cumples el requisito</strong><span>Pide confianza ${req.nombreMinimo.toLowerCase()} y tienes ${req.nombreNivel.toLowerCase()}.</span></div></div>`;
    }

    // No llego: qué me falta y cómo conseguirlo
    const yo = Confianza.perfil("yo");
    const paso = Confianza.siguientePaso(yo);
    const reto = Temporada.retos().find((r) => r.accion === "pedir_aval" && !r.completado);
    return `
      <div class="requisito-caja requisito-caja--no">${icono("candado")}
        <div>
          <strong>Pide confianza ${req.nombreMinimo.toLowerCase()} · tienes ${req.nombreNivel.toLowerCase()}</strong>
          <span>Qué te falta:</span>
          <ul>
            ${paso ? `<li><a href="perfil.html">${esc(paso.texto)}</a> (+${paso.puntos} punto de confianza)</li>` : "<li>Conseguir más avales en tu trayectoria</li>"}
            ${reto ? `<li>Reto de La Temporada: <a href="temporada.html#retos">«${esc(reto.titulo)}»</a> (+${reto.puntos} pts)</li>` : ""}
          </ul>
        </div>
      </div>`;
  }

  function seguimientoHTML(op) {
    const cand = Candidaturas.de(op.id);
    const pasos = [
      { texto: "Enviada", ok: true },
      { texto: "Vista por el club", ok: cand.estado === "vista" },
      { texto: "Entrevista", ok: false },
    ];
    return `
      <ol class="seguimiento" aria-label="Estado de tu candidatura">
        ${pasos.map((p) => `<li class="${p.ok ? "ok" : ""}">${icono(p.ok ? "checkCirculo" : "reloj")} ${p.texto}</li>`).join("")}
      </ol>`;
  }

  function tarjetaHTML(op) {
    const club = buscarClub(op.club);
    const t = TIPOS_OPORTUNIDAD[op.tipo];
    const dias = diasEntre(DATOS.hoy, op.fecha_limite);
    const enviada = Candidaturas.enviada(op.id);
    const miRol = buscarProfesional("yo").rol === op.rol;

    return `
      <article class="oportunidad oportunidad--${op.tipo} ${enviada ? "oportunidad--enviada" : ""}" id="${op.id}" tabindex="-1" aria-labelledby="titulo-${op.id}">
        <header class="oportunidad__cabecera">
          ${escudoHTML(club, "l")}
          <div>
            <p class="oportunidad__club">${esc(club.nombre)} ${club.verificado ? `<span class="club-ok" title="Club verificado">${icono("checkCirculo")}</span>` : ""}</p>
            <h2 id="titulo-${op.id}">${esc(op.puesto)}</h2>
            <p class="texto-secundario">${icono("ubicacion")} ${esc(op.ciudad)} · ${esc(club.categoria)} · ${esc(op.modalidad)} · ${esc(op.duracion)}</p>
          </div>
          <div class="oportunidad__etiquetas">
            <span class="tag-tipo tag-tipo--${op.tipo === "beca" ? "evento" : op.tipo}">${icono(t.icono)} ${t.nombre}</span>
            ${miRol ? '<span class="tag-rol">Tu rol</span>' : ""}
          </div>
        </header>

        <p>${esc(op.descripcion)}</p>
        <ul class="chips">${op.requisitos.map((r) => `<li class="chip">${esc(r)}</li>`).join("")}</ul>

        ${enviada ? seguimientoHTML(op) : requisitoHTML(op)}

        <footer class="oportunidad__pie">
          <span class="texto-secundario">${icono("reloj")} ${dias > 0 ? `Cierra en ${dias} días (${fechaCorta(op.fecha_limite)})` : "Cierra hoy"} · ${op.candidaturas + (enviada ? 1 : 0)} candidaturas</span>
          ${enviada
            ? `<span class="hecho">${icono("checkCirculo")} Candidatura enviada</span>`
            : `<button class="btn ${Candidaturas.requisito(op.id).cumple ? "btn--verificado" : "btn--secundario"}" type="button" data-accion="postular" data-id="${op.id}">${icono(t.icono)} ${t.accion}</button>`}
        </footer>
      </article>`;
  }

  function pintarLista() {
    const resultado = filtradas();
    contador.textContent = `${resultado.length} ${resultado.length === 1 ? "oportunidad" : "oportunidades"}`;
    lista.innerHTML = resultado.length
      ? resultado.map(tarjetaHTML).join("")
      : '<p class="vacio">No hay oportunidades con esos filtros.</p>';
    if (destacada) document.getElementById(destacada)?.classList.add("oportunidad--destacada");
  }

  /* ---------- 4. MIS CANDIDATURAS ---------- */

  function pintarCandidaturas() {
    const mias = Estado.leer().candidaturas;
    misCandidaturas.innerHTML = `
      <h2 class="tarjeta__titulo">${icono("maletin")} Mis candidaturas <span class="texto-secundario">${mias.length}</span></h2>
      ${mias.length ? `
        <ul class="mini-candidaturas">
          ${mias.map((c) => {
            const op = buscarOportunidad(c.oportunidad);
            const club = buscarClub(op.club);
            return `
              <li>
                ${escudoHTML(club, "s")}
                <div>
                  <a href="#${op.id}"><strong>${esc(op.puesto)}</strong></a>
                  <span class="texto-secundario">${esc(club.nombre)}</span>
                </div>
                <span class="estado-cand estado-cand--${c.estado}">${c.estado === "vista" ? "Vista" : "Enviada"}</span>
              </li>`;
          }).join("")}
        </ul>` : '<p class="texto-secundario">Aún no te has propuesto a ninguna. Empieza por las que cumples.</p>'}`;
  }

  function pintarTodo() {
    pintarSituacion();
    pintarTipos();
    pintarLista();
    pintarCandidaturas();
  }

  /* ---------- EVENTOS ---------- */

  buscador.addEventListener("input", pintarLista);
  selectorRol.addEventListener("change", pintarLista);
  document.getElementById("form-oportunidades").addEventListener("submit", (e) => { e.preventDefault(); pintarLista(); });

  zonaTipos.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-tipo]");
    if (!boton) return;
    tipo = boton.dataset.tipo;
    pintarTipos();
    pintarLista();
  });

  botonCumplo.addEventListener("click", () => {
    const activo = botonCumplo.getAttribute("aria-pressed") === "true";
    botonCumplo.setAttribute("aria-pressed", String(!activo));
    pintarLista();
  });

  lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest('[data-accion="postular"]');
    if (!boton) return;
    const op = buscarOportunidad(boton.dataset.id);
    const resultado = Candidaturas.postular(op.id);
    if (resultado.ok) {
      avisar(`Candidatura enviada a ${buscarClub(op.club).nombre} con tu perfil verificado`, "verificado");
    } else {
      avisar(`${resultado.motivo} Mira «Qué te falta» en la tarjeta.`);
      document.getElementById(op.id)?.querySelector(".requisito-caja")?.classList.add("requisito-caja--resaltar");
    }
  });

  // Cualquier cambio (aval aceptado, candidatura vista...) repinta la página
  window.addEventListener("estado:cambio", pintarTodo);

  pintarTodo();

  // Enlace directo (oportunidades.html#op1): desplazar y resaltar
  if (destacada) {
    const destino = document.getElementById(destacada);
    if (destino) {
      destino.scrollIntoView({ block: "center" });
      destino.focus({ preventScroll: true });
    }
  }
});
