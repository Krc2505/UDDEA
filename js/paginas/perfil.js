/* ==========================================================
   perfil.js — Trayectoria verificada (pages/perfil.html)
   ----------------------------------------------------------
   perfil.html         → mi perfil (Álex, usuario de la demo)
   perfil.html?id=p3   → perfil de otra persona

   Partes de la página:
   1. Cabecera (nombre, rol, objetivo, insignias, acciones)
   2. Trayectoria: etapas con avales, confirmación del club
      y botones (pedir aval / confirmar / avalar)
   3. Sobre mí: resumen, competencias, idiomas, formación
   4. Panel de confianza: nivel, desglose y siguiente paso
   5. Ventana para pedir un aval

   La página se vuelve a pintar entera cada vez que cambia
   el Estado (evento "estado:cambio"): así nunca se queda
   un dato desactualizado.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("perfil");
  if (!contenedor) return;

  const id = parametro("id") || "yo";
  const esMio = id === "yo";

  if (!buscarProfesional(id)) {
    contenedor.innerHTML = `
      <div class="vacio" style="margin-top: var(--e-7)">
        <p>No existe ningún perfil con ese identificador.</p>
        <a class="btn" href="perfiles.html">Ir a la Red</a>
      </div>`;
    return;
  }

  /* ---------- PINTAR ---------- */

  function pintar() {
    const p = Confianza.perfil(id);
    const confianza = Confianza.calcular(p);
    document.title = `${esMio ? "Mi perfil" : p.nombre} · UDDEA`;

    contenedor.innerHTML = `
      ${cabeceraHTML(p, confianza)}
      <div class="grid-2">
        <div class="pila">
          ${trayectoriaHTML(p, confianza)}
          ${sobreHTML(p)}
        </div>
        <aside class="pila" aria-label="Confianza">
          ${panelConfianzaHTML(p, confianza)}
          ${esMio ? avalesDadosHTML() : coincidenciasHTML(p)}
        </aside>
      </div>`;
  }

  /* 1. CABECERA */
  function cabeceraHTML(p, confianza) {
    const club = buscarClub(p.club);
    const insignias = [
      insigniaConfianza(confianza),
      p.disponible ? `<span class="insignia">${icono("rayo")} Disponible en el mercado</span>` : "",
      p.mentor ? `<span class="insignia insignia--verificado">${icono("mentor")} Mentor/a</span>` : "",
      p.nuevo ? `<span class="chip">Nuevo profesional</span>` : "",
    ].join("") + (esMio ? insigniasTemporadaHTML() : "");

    const acciones = esMio
      ? `<button class="interruptor" type="button" role="switch" aria-checked="${Boolean(p.disponible)}" data-accion="disponible">
           <span class="interruptor__pista" aria-hidden="true"></span>
           Disponible en el mercado
         </button>
         <p class="texto-secundario perfil-cabecera__ayuda">Los clubes te verán en sus búsquedas de mercado.</p>`
      : `<button class="btn" type="button" data-accion="contactar">${icono("mensaje")} Contactar</button>
         <a class="btn btn--secundario" href="perfiles.html">${icono("red")} Volver a la Red</a>`;

    return `
      <section class="perfil-cabecera tarjeta" aria-labelledby="perfil-nombre">
        ${avatarHTML(p, "xl", confianza.nivel >= 2)}
        <div class="perfil-cabecera__datos">
          <p class="antetitulo">${esMio ? "Mi perfil" : "Perfil profesional"}</p>
          <h1 id="perfil-nombre">${esc(p.nombre)}</h1>
          <p class="perfil-cabecera__rol">${esc(p.rol)} · ${esc(club.nombre)} · ${esc(p.ciudad)}</p>
          ${p.objetivo ? `<p class="perfil-cabecera__objetivo">${icono("diana")} <span><strong>Objetivo:</strong> ${esc(p.objetivo)}</span></p>` : ""}
          <div class="chips">${insignias}</div>
        </div>
        <div class="perfil-cabecera__acciones">${acciones}</div>
      </section>`;
  }

  // Nivel e insignias de La Temporada (Bloque 3), solo en mi perfil
  function insigniasTemporadaHTML() {
    const r = Temporada.resumen();
    const convocado = Temporada.convocatoria().estoyDentro;
    return [
      `<a class="insignia" href="temporada.html">${icono("trofeo")} ${esc(r.actual.nombre)} · ${r.puntos} pts</a>`,
      ...r.insignias.map((i) => `<span class="insignia">${icono("estrella")} ${esc(i)}</span>`),
      convocado ? `<a class="insignia" href="temporada.html#convocatoria">${icono("estrella")} Convocado jornada ${DATOS.temporada.jornada_actual}</a>` : "",
    ].join("");
  }

  /* 2. TRAYECTORIA */
  function trayectoriaHTML(p, confianza) {
    const pedidos = Estado.leer().avales_pedidos;

    const etapas = confianza.etapas.map((etapa) => {
      const club = etapa.clubDatos;
      const años = `${etapa.desde} – ${etapa.hasta ?? "actualidad"}`;

      const estados = {
        confirmada: { texto: "Confirmada por el club", icono: "checkCirculo" },
        avalada: { texto: "Avalada", icono: "escudo" },
        "sin-avalar": { texto: "Sin avalar", icono: "reloj" },
      };
      const est = estados[etapa.estado];

      const avalistas = etapa.avales.length
        ? `<ul class="avalistas">${etapa.avales.map((idA) => {
            const a = buscarProfesional(idA);
            const enlace = idA === "yo" ? "perfil.html" : `perfil.html?id=${esc(idA)}`;
            return `<li><a href="${enlace}">${avatarHTML(a, "s")}<span>${esc(idA === "yo" ? "Tú" : a.nombre)}</span></a></li>`;
          }).join("")}</ul>`
        : `<p class="texto-secundario">Nadie ha avalado esta etapa todavía.</p>`;

      // Solicitudes pendientes (solo en mi perfil)
      const pendientes = esMio
        ? pedidos.filter((s) => s.etapa === etapa.indice && s.estado === "pendiente").map((s) => {
            const quien = s.tipo === "club" ? club.nombre : buscarProfesional(s.a).nombre;
            return `<p class="etapa__pendiente">${icono("reloj")} Solicitud enviada a ${esc(quien)} · esperando respuesta</p>`;
          }).join("")
        : "";

      // Botones según de quién sea el perfil
      let botones = "";
      if (esMio) {
        const hayCandidatos = Confianza.candidatos(p, etapa.indice).length > 0;
        const clubPendiente = pedidos.some((s) => s.etapa === etapa.indice && s.tipo === "club" && s.estado === "pendiente");
        if (etapa.avales.length < 2 && hayCandidatos) {
          botones += `<button class="btn btn--pequeno btn--verificado" type="button" data-accion="pedir-aval" data-etapa="${etapa.indice}">${icono("apreton")} Pedir aval</button>`;
        }
        if (!etapa.confirmada && club.verificado && !clubPendiente) {
          botones += `<button class="btn btn--pequeno btn--secundario" type="button" data-accion="pedir-club" data-etapa="${etapa.indice}">${icono("escudo")} Pedir confirmación al club</button>`;
        }
        if (!club.verificado && !etapa.confirmada) {
          botones += `<span class="texto-secundario">${esc(club.nombre)} aún no está verificado en UDDEA.</span>`;
        }
      } else if (Confianza.puedoAvalar(p, etapa.indice)) {
        botones = `<button class="btn btn--pequeno btn--verificado" type="button" data-accion="avalar" data-etapa="${etapa.indice}">${icono("apreton")} Avalar esta etapa</button>
                   <span class="texto-secundario">Coincidiste con ${esc(p.nombre.split(" ")[0])} en ${esc(club.nombre)}.</span>`;
      }

      const puntos = Array.from({ length: Confianza.PUNTOS_POR_ETAPA }, (_, i) =>
        `<span class="${i < etapa.puntos ? "lleno" : ""}"></span>`).join("");

      return `
        <li class="etapa etapa--${etapa.estado}">
          <div class="etapa__marca">${escudoHTML(club, "l")}</div>
          <div class="etapa__cuerpo">
            <div class="etapa__cabecera">
              <h3>${esc(etapa.cargo)}</h3>
              <span class="estado-etapa estado-etapa--${etapa.estado}">${icono(est.icono)} ${est.texto}</span>
            </div>
            <p class="etapa__club">${esc(club.nombre)} · ${esc(club.categoria)} · ${años}</p>
            <p class="etapa__puntos">
              <span class="puntos-etapa" aria-hidden="true">${puntos}</span>
              <span class="texto-secundario">${etapa.puntos} de ${Confianza.PUNTOS_POR_ETAPA} puntos de confianza</span>
            </p>
            ${avalistas}
            ${pendientes}
            ${botones ? `<div class="etapa__acciones">${botones}</div>` : ""}
          </div>
        </li>`;
    }).join("");

    return `
      <section class="tarjeta" aria-labelledby="titulo-trayectoria">
        <div class="tarjeta__titulo">
          <h2 id="titulo-trayectoria">${icono("escudo")} Trayectoria verificada</h2>
        </div>
        <p class="texto-secundario">Cada etapa la avalan personas que coincidieron en ese club y, si el club está verificado, la confirma el propio club.</p>
        <ol class="linea-tiempo">${etapas}</ol>
      </section>`;
  }

  /* 3. SOBRE MÍ */
  function sobreHTML(p) {
    const lista = (items) => items.map((i) => `<li class="chip">${esc(i)}</li>`).join("");
    return `
      <section class="tarjeta" aria-labelledby="titulo-sobre">
        <h2 id="titulo-sobre" class="tarjeta__titulo">${esMio ? "Sobre mí" : `Sobre ${esc(p.nombre.split(" ")[0])}`}</h2>
        <p>${esc(p.resumen)}</p>
        <div class="sobre-grid">
          <div>
            <h3 class="antetitulo">Competencias</h3>
            <ul class="chips">${lista(p.competencias)}</ul>
          </div>
          <div>
            <h3 class="antetitulo">Idiomas</h3>
            <ul class="chips">${lista(p.idiomas)}</ul>
          </div>
          ${p.formacion ? `
          <div>
            <h3 class="antetitulo">Formación</h3>
            <ul class="chips">${lista(p.formacion)}</ul>
          </div>` : ""}
        </div>
      </section>`;
  }

  /* 4. PANEL DE CONFIANZA */
  function panelConfianzaHTML(p, c) {
    const escalones = Confianza.NIVELES.map((n) =>
      `<li class="${n.nivel <= c.nivel ? "alcanzado" : ""} ${n.nivel === c.nivel ? "actual" : ""}">${esc(n.nombre)}</li>`
    ).join("");

    const desglose = c.etapas.map((e) => `
      <li>
        <span>${esc(e.clubDatos.nombre)}</span>
        <span>${e.puntos}/${Confianza.PUNTOS_POR_ETAPA}</span>
      </li>`).join("");

    let paso = "";
    if (esMio) {
      const siguiente = Confianza.siguientePaso(p);
      paso = siguiente
        ? `<div class="siguiente-paso">
             <p class="antetitulo">Siguiente paso</p>
             <p>${esc(siguiente.texto)} <strong>(+${siguiente.puntos} punto)</strong></p>
             <button class="btn btn--pequeno btn--verificado" type="button"
               data-accion="${siguiente.tipo === "club" ? "pedir-club" : "pedir-aval"}" data-etapa="${siguiente.etapa.indice}">
               Hacerlo ahora
             </button>
           </div>`
        : `<div class="siguiente-paso"><p class="siguiente-paso__completo">${icono("checkCirculo")} Has conseguido todo lo posible por ahora.</p></div>`;
    }

    return `
      <section class="tarjeta panel-confianza nivel-${c.nivel}" aria-labelledby="titulo-confianza">
        <p class="antetitulo">Nivel de confianza</p>
        <h2 id="titulo-confianza" class="panel-confianza__nivel">${esc(c.nombre)}</h2>
        <p class="panel-confianza__cifra"><strong>${c.porcentaje} %</strong> · ${c.puntos} de ${c.maximo} puntos</p>
        <div class="progreso progreso--verificado" role="img" aria-label="${c.porcentaje} por ciento">
          <div class="progreso__relleno" style="width: ${c.porcentaje}%"></div>
        </div>
        <ol class="escalones" aria-label="Niveles">${escalones}</ol>

        <h3 class="antetitulo">De dónde sale</h3>
        <ul class="desglose">${desglose}</ul>

        ${paso}

        <details class="como-se-calcula">
          <summary>¿Cómo se calcula?</summary>
          <p>Cada etapa suma hasta <strong>3 puntos</strong>:</p>
          <ul>
            <li>+1 por el primer aval</li>
            <li>+1 por el segundo aval</li>
            <li>+1 si el club la confirma</li>
          </ul>
          <p>Solo puede avalar quien estuvo en ese club en esos años y tiene su perfil verificado.</p>
          <ul>
            <li><strong>Básica:</strong> algún punto.</li>
            <li><strong>Media:</strong> 50 % de los puntos y la etapa actual avalada.</li>
            <li><strong>Alta:</strong> 80 % y toda la trayectoria avalada.</li>
          </ul>
        </details>
      </section>`;
  }

  /* Mi perfil: avales que he dado y a quién puedo avalar */
  function avalesDadosHTML() {
    const dados = [];
    const posibles = [];

    DATOS.profesionales.filter((o) => o.id !== "yo").forEach((base) => {
      const otro = Confianza.perfil(base.id);
      Confianza.coincidenciasConmigo(otro).forEach(({ etapa, indice }) => {
        const club = buscarClub(etapa.club);
        const item = { otro, club, indice };
        if (etapa.avales.includes("yo")) dados.push(item);
        else posibles.push(item);
      });
    });

    const fila = ({ otro, club }, extra = "") => `
      <li>
        <a href="perfil.html?id=${esc(otro.id)}">${avatarHTML(otro, "s")}
          <span><strong>${esc(otro.nombre)}</strong><small>${esc(club.nombre)}</small></span>
        </a>${extra}
      </li>`;

    return `
      <section class="tarjeta" aria-labelledby="titulo-avales-dados">
        <h2 id="titulo-avales-dados" class="tarjeta__titulo">${icono("apreton")} La confianza es mutua</h2>
        ${posibles.length ? `
          <p class="texto-secundario">Coincidiste con estas personas. Puedes avalar su etapa:</p>
          <ul class="lista-personas">${posibles.map((i) => fila(i, `<span class="insignia insignia--verificado">Puedes avalar</span>`)).join("")}</ul>` : ""}
        <p class="texto-secundario">${dados.length ? "Ya has avalado a:" : "Aún no has avalado a nadie."}</p>
        ${dados.length ? `<ul class="lista-personas">${dados.map((i) => fila(i)).join("")}</ul>` : ""}
      </section>`;
  }

  /* Perfil de otra persona: dónde coincidimos */
  function coincidenciasHTML(p) {
    const comunes = Confianza.coincidenciasConmigo(p);
    if (!comunes.length) {
      return `
        <section class="tarjeta">
          <h2 class="tarjeta__titulo">${icono("apreton")} Avales</h2>
          <p class="texto-secundario">No has coincidido con ${esc(p.nombre.split(" ")[0])} en ningún club, así que no puedes avalar su trayectoria. Así los avales tienen valor.</p>
        </section>`;
    }
    const clubes = [...new Set(comunes.map(({ etapa }) => buscarClub(etapa.club).nombre))];
    return `
      <section class="tarjeta">
        <h2 class="tarjeta__titulo">${icono("apreton")} Coincidisteis</h2>
        <p class="texto-secundario">Estuvisteis a la vez en <strong>${esc(clubes.join(", "))}</strong>. Puedes avalar esa etapa desde su trayectoria.</p>
      </section>`;
  }

  /* ---------- ACCIONES (un solo escuchador para toda la página) ---------- */

  contenedor.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;
    const indice = Number(boton.dataset.etapa);

    switch (boton.dataset.accion) {
      case "disponible": {
        const activo = boton.getAttribute("aria-checked") === "true";
        Estado.actualizar((e) => { e.perfil.disponible = !activo; });
        avisar(!activo ? "Ahora apareces como disponible para los clubes" : "Ya no apareces como disponible");
        break;
      }
      case "pedir-aval":
        abrirDialogoAval(indice);
        break;
      case "pedir-club": {
        const club = buscarClub(buscarProfesional("yo").trayectoria[indice].club);
        Confianza.pedirConfirmacionClub(indice);
        avisar(`Solicitud enviada a ${club.nombre}`);
        break;
      }
      case "avalar": {
        const p = buscarProfesional(id);
        const club = buscarClub(p.trayectoria[indice].club);
        Confianza.avalar(id, indice);
        avisar(`Has avalado la etapa de ${p.nombre} en ${club.nombre}`, "verificado");
        break;
      }
      case "contactar":
        avisar("Demo: aquí se abriría un mensaje privado");
        break;
    }
  });

  /* ---------- 5. VENTANA PARA PEDIR UN AVAL ---------- */

  const dialogo = document.getElementById("dialogo-aval");
  const formulario = document.getElementById("form-aval");
  let etapaElegida = null;

  dialogo.querySelectorAll("[data-cerrar]").forEach((b) => {
    if (b.classList.contains("dialogo__cerrar")) b.innerHTML = icono("cerrar");
    b.addEventListener("click", () => dialogo.close());
  });

  function abrirDialogoAval(indice) {
    const yo = Confianza.perfil("yo");
    const etapa = yo.trayectoria[indice];
    const club = buscarClub(etapa.club);
    const candidatos = Confianza.candidatos(yo, indice);
    etapaElegida = indice;

    document.getElementById("dialogo-aval-titulo").textContent = `${etapa.cargo} en ${club.nombre}`;
    document.getElementById("dialogo-aval-explicacion").textContent =
      `Solo aparecen personas que estuvieron en ${club.nombre} en esos años y tienen su perfil verificado.`;

    document.getElementById("dialogo-aval-opciones").innerHTML =
      '<legend class="visually-hidden">¿A quién se lo pides?</legend>' +
      candidatos.map((c, i) => {
        const suya = c.trayectoria.find((e) => e.club === etapa.club);
        return `
          <label class="opcion">
            <input type="radio" name="avalista" value="${esc(c.id)}" ${i === 0 ? "checked" : ""}>
            ${avatarHTML(c)}
            <span><strong>${esc(c.nombre)}</strong>
              <small>${esc(suya.cargo)} · ${suya.desde} – ${suya.hasta ?? "actualidad"}</small>
            </span>
          </label>`;
      }).join("");

    const primero = candidatos[0];
    document.getElementById("dialogo-aval-mensaje").value = primero
      ? `Hola, ${primero.nombre.split(" ")[0]}. ¿Podrías avalar mi etapa como ${etapa.cargo.toLowerCase()} en ${club.nombre}? Coincidimos allí. ¡Gracias!`
      : "";

    dialogo.showModal();
  }

  // Al cambiar de persona, el saludo del mensaje cambia también
  dialogo.addEventListener("change", (evento) => {
    if (evento.target.name !== "avalista") return;
    const elegido = buscarProfesional(evento.target.value);
    const mensaje = document.getElementById("dialogo-aval-mensaje");
    mensaje.value = mensaje.value.replace(/^Hola, [^.]+\./, `Hola, ${elegido.nombre.split(" ")[0]}.`);
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const elegido = formulario.querySelector('input[name="avalista"]:checked');
    if (!elegido || etapaElegida === null) return;
    Confianza.pedirAval(etapaElegida, elegido.value);
    dialogo.close();
    avisar(`Solicitud de aval enviada a ${buscarProfesional(elegido.value).nombre}`);
  });

  /* ---------- ARRANQUE ---------- */

  window.addEventListener("estado:cambio", pintar);
  pintar();
});
