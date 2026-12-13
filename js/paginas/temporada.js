/* ==========================================================
   temporada.js (página) — La Temporada · Bloque 3
   Pinta lo que calcula js/temporada.js:
   1. Cabecera: nivel, puntos, racha, insignias
   2. Calendario: pretemporada · jornada · mercado
   3. Plan hacia el objetivo de carrera
   4. Retos por fase (se completan solos)
   5. Convocatoria de la jornada
   6. Recursos desbloqueables
   Se vuelve a pintar cada vez que cambia el Estado.
   ========================================================== */

const NOMBRES_FASE = {
  pretemporada: { titulo: "Pretemporada", texto: "Pon tu perfil a punto. Se hace una sola vez.", icono: "silbato" },
  jornada: { titulo: `Jornada ${DATOS.temporada.jornada_actual}`, texto: "Retos de esta semana. Cada lunes, jornada nueva.", icono: "bandera" },
  mercado: { titulo: "Mercado de fichajes", texto: "Retos especiales cuando los clubes más se mueven.", icono: "rayo" },
};

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("temporada");
  if (!contenedor) return;

  function pintar() {
    const r = Temporada.resumen();
    const retos = Temporada.retos();
    const mercado = Temporada.ventana();
    contenedor.innerHTML = `
      ${cabeceraHTML(r)}
      ${calendarioHTML(retos, mercado)}
      <div class="grid-2">
        <div class="pila">
          ${planHTML()}
          ${retosHTML(retos, mercado)}
        </div>
        <aside class="pila" aria-label="Convocatoria y recursos">
          ${convocatoriaHTML()}
          ${recursosHTML(r)}
          ${comoFuncionaHTML()}
        </aside>
      </div>`;
  }

  /* 1. CABECERA */
  function cabeceraHTML(r) {
    const T = DATOS.temporada;
    const niveles = T.niveles.map((n) =>
      `<li class="${r.puntos >= n.minimo ? "alcanzado" : ""} ${n.nombre === r.actual.nombre ? "actual" : ""}">
        <span>${esc(n.nombre)}</span><small>${n.minimo}</small>
      </li>`).join("");

    return `
      <section class="tarjeta tarjeta--temporada temporada-cabecera" aria-labelledby="temporada-nivel">
        <div class="temporada-cabecera__principal">
          <p class="antetitulo">${esc(T.nombre)} · Jornada ${T.jornada_actual} de ${T.total_jornadas}</p>
          <h1 id="temporada-nivel">${icono("trofeo")} ${esc(r.actual.nombre)}</h1>
          <p class="temporada-cabecera__puntos"><strong>${r.puntos} puntos</strong>
            ${r.siguiente ? ` · te faltan ${r.faltan} para <strong>${esc(r.siguiente.nombre)}</strong>` : " · nivel máximo"}</p>
          <div class="progreso progreso--temporada" role="img" aria-label="${r.progreso} por ciento hacia el siguiente nivel">
            <div class="progreso__relleno" style="width: ${r.progreso}%"></div>
          </div>
          <ol class="niveles-temporada" aria-label="Niveles">${niveles}</ol>
        </div>
        <dl class="temporada-cabecera__datos">
          <div><dt>Racha</dt><dd>${icono("rayo")} ${r.racha} jornadas</dd></div>
          <div><dt>Retos</dt><dd>${icono("checkCirculo")} ${r.hechos} de ${r.total}</dd></div>
          <div class="temporada-cabecera__insignias">
            <dt>Insignias</dt>
            <dd>${r.insignias.length
              ? r.insignias.map((i) => `<span class="insignia">${icono("estrella")} ${esc(i)}</span>`).join("")
              : "<span>Aún ninguna</span>"}</dd>
          </div>
        </dl>
      </section>`;
  }

  /* 2. CALENDARIO */
  function calendarioHTML(retos, mercado) {
    const contar = (fase) => {
      const deFase = retos.filter((r) => r.fase === fase);
      return { hechos: deFase.filter((r) => r.completado).length, total: deFase.length };
    };
    const pre = contar("pretemporada");
    const jor = contar("jornada");
    const mer = contar("mercado");

    const estadoMercado = mercado.abierta
      ? `<span class="fase__estado fase__estado--vivo">${mercado.simulada ? "Abierto (simulado)" : "Abierto"}</span>`
      : `<span class="fase__estado">Abre en ${mercado.dias} días</span>`;

    return `
      <section class="calendario" aria-label="Fases de la temporada">
        <div class="fase ${pre.hechos === pre.total ? "fase--hecha" : ""}">
          <p class="fase__titulo">${icono("silbato")} Pretemporada</p>
          <span class="fase__estado">${pre.hechos === pre.total ? "Completada" : `${pre.hechos} de ${pre.total}`}</span>
        </div>
        <div class="fase fase--activa">
          <p class="fase__titulo">${icono("bandera")} Jornada ${DATOS.temporada.jornada_actual}</p>
          <span class="fase__estado fase__estado--vivo">En juego · ${jor.hechos} de ${jor.total}</span>
        </div>
        <div class="fase ${mercado.abierta ? "fase--activa" : "fase--cerrada"}">
          <p class="fase__titulo">${icono("rayo")} ${esc(mercado.nombre)}</p>
          ${estadoMercado}
          <span class="texto-secundario">${mer.hechos} de ${mer.total} retos · ${fechaCorta(mercado.inicio)} – ${fechaCorta(mercado.fin)}</span>
          <button class="interruptor" type="button" role="switch" aria-checked="${mercado.abierta}" data-accion="mercado"
            ${mercado.abierta && !mercado.simulada ? "disabled" : ""}>
            <span class="interruptor__pista" aria-hidden="true"></span>
            Demo: simular mercado abierto
          </button>
        </div>
      </section>`;
  }

  /* 3. PLAN HACIA EL OBJETIVO */
  function planHTML() {
    const p = Temporada.plan();
    const hechos = p.pasos.filter((s) => s.ok).length;
    return `
      <section class="tarjeta plan" aria-labelledby="titulo-plan">
        <div class="tarjeta__titulo">
          <h2 id="titulo-plan">${icono("diana")} Tu plan hacia el objetivo</h2>
          <span class="texto-secundario">${hechos} de ${p.pasos.length}</span>
        </div>
        <p class="plan__objetivo">«${esc(p.objetivo)}»</p>
        <ol class="plan__pasos">
          ${p.pasos.map((s, i) => `
            <li class="${s.ok ? "hecho" : ""}">
              <span class="plan__marca" aria-hidden="true">${s.ok ? icono("check") : i + 1}</span>
              <div>
                <strong>${esc(s.texto)}</strong>
                <span class="texto-secundario">${esc(s.detalle)}</span>
              </div>
              ${s.ok ? '<span class="visually-hidden">Hecho</span>' : `<a href="${ruta(s.destino)}">Ir</a>`}
            </li>`).join("")}
        </ol>
      </section>`;
  }

  /* 4. RETOS */
  function retoHTML(r) {
    const recurso = r.desbloquea ? DATOS.temporada.recursos.find((x) => x.id === r.desbloquea) : null;
    const recompensas = [
      `<span class="recompensa">+${r.puntos} pts</span>`,
      r.insignia ? `<span class="recompensa">${icono("estrella")} ${esc(r.insignia)}</span>` : "",
      recurso ? `<span class="recompensa">${icono("libro")} ${esc(recurso.titulo)}</span>` : "",
    ].join("");

    let estado;
    if (r.completado) estado = `<span class="reto__hecho">${icono("checkCirculo")} Cumplido</span>`;
    else if (r.bloqueado) estado = `<span class="reto__bloqueado">${icono("candado")} Se abre con el mercado</span>`;
    else estado = `<a class="btn btn--pequeno btn--temporada" href="${ruta(r.donde.destino)}">${esc(r.donde.texto)} ${icono("flecha")}</a>`;

    const barra = r.progreso.meta > 1 && !r.completado ? `
      <div class="reto__progreso">
        <div class="progreso progreso--temporada"><div class="progreso__relleno" style="width: ${(r.progreso.actual / r.progreso.meta) * 100}%"></div></div>
        <span class="texto-secundario">${r.progreso.actual} de ${r.progreso.meta}</span>
      </div>` : "";

    return `
      <li class="reto ${r.completado ? "reto--hecho" : ""} ${r.bloqueado ? "reto--bloqueado" : ""}">
        <div class="reto__cuerpo">
          <h4>${esc(r.titulo)} ${r.roles ? `<span class="tag-rol">Para tu rol</span>` : ""}</h4>
          <p class="texto-secundario">${esc(r.descripcion)}</p>
          <div class="reto__recompensas">${recompensas}</div>
          ${barra}
        </div>
        <div class="reto__estado">${estado}</div>
      </li>`;
  }

  function retosHTML(retos, mercado) {
    const grupos = ["jornada", "mercado", "pretemporada"].map((fase) => {
      const deFase = retos.filter((r) => r.fase === fase);
      const info = NOMBRES_FASE[fase];
      const titulo = fase === "mercado" ? mercado.nombre : info.titulo;
      return `
        <div class="grupo-retos">
          <h3>${icono(info.icono)} ${esc(titulo)}</h3>
          <p class="texto-secundario">${info.texto}</p>
          <ul class="lista-retos">${deFase.map(retoHTML).join("")}</ul>
        </div>`;
    }).join("");

    return `
      <section class="tarjeta" id="retos" aria-labelledby="titulo-retos">
        <div class="tarjeta__titulo">
          <h2 id="titulo-retos">${icono("trofeo")} Retos</h2>
        </div>
        <p class="nota-retos">${icono("bombilla")} No hay que marcar nada: cada reto se cumple solo cuando haces la acción en tu perfil, en la Mesa o en Oportunidades.</p>
        ${grupos}
      </section>`;
  }

  /* 5. CONVOCATORIA */
  function convocatoriaHTML() {
    const c = Temporada.convocatoria();
    const criterios = c.misCriterios.map((cr) => `
      <li class="${cr.ok ? "ok" : ""}">
        ${icono(cr.ok ? "checkCirculo" : "reloj")}
        <span>${esc(cr.texto)}</span>
        ${cr.ok ? "" : `<a href="${ruta(cr.destino)}">Conseguirlo</a>`}
      </li>`).join("");

    const lista = c.convocados.map((p) => {
      const conf = Confianza.calcular(p);
      const esYo = p.id === "yo";
      return `
        <li class="${esYo ? "yo" : ""}">
          ${avatarHTML(p, "s", conf.nivel >= 2)}
          <div>
            <a href="${esYo ? "perfil.html" : `perfil.html?id=${esc(p.id)}`}"><strong>${esc(esYo ? `${p.nombre} (tú)` : p.nombre)}</strong></a>
            <span class="texto-secundario">${esc(p.rol)}</span>
            ${insigniaConfianza(conf)}
          </div>
        </li>`;
    }).join("");

    return `
      <section class="tarjeta convocatoria ${c.estoyDentro ? "convocatoria--dentro" : ""}" id="convocatoria" aria-labelledby="titulo-convocatoria">
        <p class="antetitulo">Lo que ven los clubes</p>
        <h2 id="titulo-convocatoria">${icono("estrella")} Convocatoria · Jornada ${c.jornada}</h2>
        <p class="texto-secundario">Cada semana, los clubes ven una lista de perfiles disponibles, de confianza y activos. Es la recompensa principal de La Temporada.</p>
        <p class="convocatoria__estado">${c.estoyDentro ? `${icono("checkCirculo")} Estás convocado esta jornada` : "Para entrar te falta:"}</p>
        <ul class="criterios">${criterios}</ul>
        <h3 class="antetitulo">Convocados (${c.convocados.length})</h3>
        <ul class="convocados">${lista}</ul>
      </section>`;
  }

  /* 6. RECURSOS */
  function recursosHTML(r) {
    return `
      <section class="tarjeta tarjeta--compacta" aria-labelledby="titulo-recursos">
        <h2 id="titulo-recursos" class="tarjeta__titulo">${icono("libro")} Recursos del sector</h2>
        <ul class="recursos">
          ${r.recursos.map((rec) => `
            <li class="${rec.desbloqueado ? "desbloqueado" : ""}">
              ${icono(rec.desbloqueado ? "libro" : "candado")}
              <div>
                <strong>${esc(rec.titulo)}</strong>
                <span class="texto-secundario">${rec.desbloqueado ? rec.tipo : `Con el reto «${esc(rec.reto ? rec.reto.titulo : "")}»`}</span>
              </div>
              ${rec.desbloqueado ? `<button class="btn btn--pequeno btn--secundario" type="button" data-accion="recurso" data-titulo="${esc(rec.titulo)}">Abrir</button>` : ""}
            </li>`).join("")}
        </ul>
      </section>`;
  }

  function comoFuncionaHTML() {
    return `
      <details class="tarjeta tarjeta--compacta como-funciona">
        <summary>¿Cómo funciona La Temporada?</summary>
        <ul>
          <li><strong>Pretemporada:</strong> retos de bienvenida para poner el perfil a punto.</li>
          <li><strong>Jornadas:</strong> retos semanales adaptados a tu rol y a tu objetivo.</li>
          <li><strong>Mercado:</strong> retos especiales en las ventanas de fichajes (invierno y verano).</li>
          <li><strong>Niveles:</strong> Cantera, Promesa, Titular, Capitán y Referente.</li>
          <li><strong>Racha:</strong> jornadas seguidas cumpliendo algún reto.</li>
          <li>Un reto cumplido <strong>no se pierde</strong>, como un partido ganado.</li>
        </ul>
      </details>`;
  }

  /* ACCIONES */
  contenedor.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;
    if (boton.dataset.accion === "mercado") {
      const abrir = boton.getAttribute("aria-checked") !== "true";
      Temporada.simularMercado(abrir);
      avisar(abrir ? "Demo: mercado de invierno abierto. Se activan sus retos" : "Demo: mercado cerrado de nuevo");
    }
    if (boton.dataset.accion === "recurso") {
      avisar(`Demo: aquí se abriría «${boton.dataset.titulo}»`);
    }
  });

  window.addEventListener("estado:cambio", pintar);
  pintar();
});
