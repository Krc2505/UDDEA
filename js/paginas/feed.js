/* ==========================================================
   feed.js — Mesa de trabajo (pages/feed.html) · Bloque 2
   ----------------------------------------------------------
   QUÉ LA HACE DISTINTA DE UN FEED NORMAL
   1. Cada publicación tiene un TIPO y una ACCIÓN propia:
        necesidad → Proponerme   · oferta  → Me interesa
        análisis  → Guardar      · pregunta → Responder
        evento    → Apuntarme    · movimiento → Ver perfil
   2. Sin "me gusta": solo "Útil", que da reputación al autor.
   3. Orden por RELEVANCIA PARA TU ROL, y cada publicación
      explica "¿Por qué lo veo?".
   4. Las necesidades y ofertas muestran el nivel de confianza
      que piden (Bloque 1) y si lo cumples.

   ORDEN POR RELEVANCIA (puntos):
     +3   la publicación es de tu rol
     +0…2 es reciente (pierde 0,4 por día)
     +0…2 muchos "Útil" (1 punto cada 15)
     +1   pide un nivel de confianza que ya cumples
     +0,5 coincidiste con quien la publica
   ========================================================== */

const TIPOS = {
  necesidad: { nombre: "Necesidad de club", icono: "diana" },
  oferta: { nombre: "Oferta", icono: "maletin" },
  analisis: { nombre: "Análisis", icono: "grafico" },
  pregunta: { nombre: "Pregunta", icono: "pregunta" },
  movimiento: { nombre: "Movimiento", icono: "flechas" },
  evento: { nombre: "Evento", icono: "calendario" },
};

const FILTROS = [
  { id: "todo", texto: "Todo" },
  { id: "rol", texto: "Para mi rol" },
  { id: "necesidad", texto: "Necesidades" },
  { id: "oferta", texto: "Ofertas" },
  { id: "analisis", texto: "Análisis" },
  { id: "pregunta", texto: "Preguntas" },
  { id: "evento", texto: "Eventos" },
  { id: "movimiento", texto: "Movimientos" },
  { id: "guardados", texto: "Guardados" },
  { id: "mias", texto: "Mis publicaciones" },
];

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-publicaciones");
  if (!lista) return;

  const izquierda = document.getElementById("lateral-izquierda");
  const derecha = document.getElementById("lateral-derecha");
  const contador = document.getElementById("mesa-contador");
  const selectorOrden = document.getElementById("orden");
  const zonaFiltros = document.getElementById("filtros-tipo");

  let filtro = parametro("filtro") || "todo";
  const respuestasAbiertas = new Set();

  /* ---------- DATOS ---------- */

  // Publicaciones de los datos + las que ha creado el usuario
  function todas() {
    return [...Estado.leer().publicaciones_nuevas, ...DATOS.publicaciones];
  }

  function contarUtiles(pub) {
    return pub.utiles + (Estado.leer().utiles.includes(pub.id) ? 1 : 0);
  }

  function misRespuestas(pub) {
    return Estado.leer().respuestas.filter((r) => r.pub === pub.id);
  }

  function relevancia(pub) {
    const yo = Confianza.perfil("yo");
    const motivos = [];
    let puntos = 0;

    if (pub.autor === "yo") return { puntos: 100, motivos: ["La has publicado tú"] };

    if (pub.roles.includes(yo.rol)) {
      puntos += 3;
      motivos.push(`Interesa a tu rol: ${yo.rol}`);
    }

    const dias = diasEntre(pub.fecha, DATOS.hoy);
    puntos += Math.max(0, 2 - dias * 0.4);
    if (dias <= 1) motivos.push("Es de las últimas 24-48 horas");

    const utiles = contarUtiles(pub);
    puntos += Math.min(utiles / 15, 2);
    if (utiles >= 15) motivos.push(`${utiles} profesionales la marcaron como útil`);

    if (pub.oportunidad && Candidaturas.requisito(pub.oportunidad).cumple) {
      puntos += 1;
      motivos.push("Cumples el nivel de confianza que pide");
    }

    const autor = buscarProfesional(pub.autor);
    if (autor && Confianza.coincidenciasConmigo(autor).length) {
      puntos += 0.5;
      motivos.push(`Coincidiste con ${autor.nombre.split(" ")[0]} en un club`);
    }

    if (!motivos.length) motivos.push("Es reciente y de tu sector");
    return { puntos, motivos };
  }

  function filtradas() {
    const yo = buscarProfesional("yo");
    const estado = Estado.leer();
    let resultado = todas().filter((pub) => {
      switch (filtro) {
        case "todo": return true;
        case "rol": return pub.roles.includes(yo.rol);
        case "guardados": return estado.guardados.includes(pub.id);
        case "mias": return pub.autor === "yo";
        default: return pub.tipo === filtro;
      }
    });

    const orden = selectorOrden.value;
    resultado = resultado.map((pub) => ({ pub, rel: relevancia(pub) }));
    resultado.sort((a, b) => {
      if (orden === "fecha") return b.pub.fecha.localeCompare(a.pub.fecha);
      if (orden === "utiles") return contarUtiles(b.pub) - contarUtiles(a.pub);
      return b.rel.puntos - a.rel.puntos;
    });
    return resultado;
  }

  /* ---------- PIEZAS DE UNA PUBLICACIÓN ---------- */

  function autorHTML(pub) {
    if (pub.autor === "uddea") {
      return `
        <span class="avatar avatar--uddea" aria-hidden="true">U</span>
        <div class="publicacion__autor">
          <strong>Equipo UDDEA</strong>
          <span>Comunidad · ${fechaRelativa(pub.fecha)}</span>
        </div>`;
    }

    const autor = Confianza.perfil(pub.autor);
    const enlace = pub.autor === "yo" ? "perfil.html" : `perfil.html?id=${esc(autor.id)}`;
    const nombre = pub.autor === "yo" ? "Tú" : autor.nombre;
    const confianza = Confianza.calcular(autor);

    // Necesidades y ofertas: habla el club, firmado por la persona
    if (pub.club) {
      const club = buscarClub(pub.club);
      return `
        ${escudoHTML(club)}
        <div class="publicacion__autor">
          <strong>${esc(club.nombre)} ${club.verificado ? `<span class="club-verificado" title="Club verificado">${icono("checkCirculo")}</span>` : ""}</strong>
          <span>Publicado por <a href="${enlace}">${esc(nombre)}</a> · ${esc(autor.rol)} · ${fechaRelativa(pub.fecha)}</span>
        </div>`;
    }

    return `
      ${avatarHTML(autor, "", confianza.nivel >= 2)}
      <div class="publicacion__autor">
        <strong><a href="${enlace}">${esc(nombre)}</a> ${insigniaConfianza(confianza)}</strong>
        <span>${esc(autor.rol)} · ${esc(buscarClub(autor.club).nombre)} · ${fechaRelativa(pub.fecha)}</span>
      </div>`;
  }

  // Caja de la oportunidad enlazada (necesidades y ofertas)
  function oportunidadHTML(pub) {
    const op = buscarOportunidad(pub.oportunidad);
    if (!op) return "";
    const req = Candidaturas.requisito(op.id);
    const requisito = req.minimo === 0
      ? `<span class="requisito requisito--ok">${icono("checkCirculo")} Sin nivel mínimo de confianza</span>`
      : req.cumple
      ? `<span class="requisito requisito--ok">${icono("checkCirculo")} Pide confianza ${req.nombreMinimo.toLowerCase()}: la cumples</span>`
      : `<span class="requisito requisito--no">${icono("candado")} Pide confianza ${req.nombreMinimo.toLowerCase()} y tienes ${req.nombreNivel.toLowerCase()} · <a href="perfil.html">Mejorar mi confianza</a></span>`;
    return `
      <div class="publicacion__oportunidad">
        <p><strong>${esc(op.puesto)}</strong></p>
        <p class="texto-secundario">${icono("ubicacion")} ${esc(op.ciudad)} · ${esc(op.modalidad)} · Hasta el ${fechaCorta(op.fecha_limite)} · ${op.candidaturas} candidaturas</p>
        ${requisito}
      </div>`;
  }

  function eventoHTML(pub) {
    const evento = DATOS.encuentros.find((e) => e.id === pub.evento);
    if (!evento) return "";
    return `
      <div class="publicacion__oportunidad">
        <p class="texto-secundario">${icono("calendario")} ${fechaCorta(evento.fecha)} · ${esc(evento.modalidad)} · ${evento.plazas} plazas</p>
      </div>`;
  }

  // Botón principal según el tipo
  function accionPrincipalHTML(pub) {
    const estado = Estado.leer();
    switch (pub.tipo) {
      case "necesidad":
      case "oferta": {
        if (!pub.oportunidad) return "";
        if (Candidaturas.enviada(pub.oportunidad)) {
          return `<span class="hecho">${icono("checkCirculo")} Propuesta enviada</span>`;
        }
        const texto = pub.tipo === "necesidad" ? "Proponerme" : "Me interesa";
        const extra = pub.tipo === "oferta"
          ? `<button class="btn btn--pequeno btn--fantasma" type="button" data-accion="recomendar" data-id="${pub.id}">${icono("red")} Recomendar a alguien</button>` : "";
        return `<button class="btn btn--pequeno btn--verificado" type="button" data-accion="proponer" data-id="${pub.id}">${icono("diana")} ${texto}</button>${extra}`;
      }
      case "analisis": {
        const guardado = estado.guardados.includes(pub.id);
        return `<button class="btn btn--pequeno ${guardado ? "" : "btn--secundario"}" type="button" data-accion="guardar" data-id="${pub.id}" aria-pressed="${guardado}">
          ${icono("marcador")} ${guardado ? "Guardado" : "Guardar"}</button>`;
      }
      case "pregunta":
        return `<button class="btn btn--pequeno btn--secundario" type="button" data-accion="responder" data-id="${pub.id}" aria-expanded="${respuestasAbiertas.has(pub.id)}">
          ${icono("mensaje")} Responder</button>`;
      case "evento": {
        const apuntado = estado.inscripciones.includes(pub.evento);
        return `<button class="btn btn--pequeno ${apuntado ? "" : "btn--secundario"}" type="button" data-accion="apuntarme" data-id="${pub.id}" aria-pressed="${apuntado}">
          ${icono("calendario")} ${apuntado ? "Apuntado" : "Apuntarme"}</button>`;
      }
      case "movimiento":
        return pub.autor === "yo" ? "" :
          `<a class="btn btn--pequeno btn--secundario" href="perfil.html?id=${esc(pub.autor)}">${icono("escudo")} Ver su trayectoria</a>`;
      default:
        return "";
    }
  }

  function respuestasHTML(pub) {
    const mias = misRespuestas(pub);
    const yo = buscarProfesional("yo");
    const abiertas = respuestasAbiertas.has(pub.id);
    if (!mias.length && !abiertas) return "";

    const listado = mias.map((r) => `
      <li class="respuesta">
        ${avatarHTML(yo, "s")}
        <div><strong>Tú</strong> <span class="texto-secundario">· ahora</span><p>${esc(r.texto)}</p></div>
      </li>`).join("");

    const formulario = abiertas ? `
      <form class="respuesta-form" data-pub="${pub.id}">
        <label class="visually-hidden" for="resp-${pub.id}">Tu respuesta</label>
        <textarea class="textarea" id="resp-${pub.id}" rows="2" maxlength="500" placeholder="Comparte tu experiencia…"></textarea>
        <div class="respuesta-form__pie">
          <button class="btn btn--pequeno btn--fantasma" type="button" data-accion="responder" data-id="${pub.id}">Cancelar</button>
          <button class="btn btn--pequeno" type="submit">Responder</button>
        </div>
      </form>` : "";

    return `<div class="publicacion__respuestas">${listado ? `<ul>${listado}</ul>` : ""}${formulario}</div>`;
  }

  function tarjetaHTML({ pub, rel }) {
    const tipo = TIPOS[pub.tipo];
    const marcadaUtil = Estado.leer().utiles.includes(pub.id);
    const respuestas = pub.respuestas + misRespuestas(pub).length;
    const esMia = pub.autor === "yo";

    return `
      <article class="publicacion publicacion--${pub.tipo}" id="pub-${pub.id}" aria-labelledby="titulo-${pub.id}">
        <header class="publicacion__cabecera">
          ${autorHTML(pub)}
          <span class="tag-tipo tag-tipo--${pub.tipo}">${icono(tipo.icono)} ${tipo.nombre}</span>
        </header>

        <h2 class="publicacion__titulo" id="titulo-${pub.id}">${esc(pub.titulo)}</h2>
        ${pub.texto ? `<p class="publicacion__texto">${esc(pub.texto)}</p>` : ""}
        ${pub.adjunto ? `<p class="adjunto">${icono("libro")} ${esc(pub.adjunto)}</p>` : ""}
        ${pub.oportunidad ? oportunidadHTML(pub) : ""}
        ${pub.evento ? eventoHTML(pub) : ""}

        <div class="publicacion__acciones">
          ${esMia ? `<span class="texto-secundario">${icono("estrella")} ${contarUtiles(pub)} útil</span>` : `
          <button class="boton-util" type="button" data-accion="util" data-id="${pub.id}" aria-pressed="${marcadaUtil}"
            aria-label="Marcar como útil. ${contarUtiles(pub)} lo han marcado">
            ${icono("estrella")} Útil <span>${contarUtiles(pub)}</span>
          </button>`}
          ${accionPrincipalHTML(pub)}
          <span class="texto-secundario publicacion__respuestas-num">${icono("mensaje")} ${respuestas}</span>
          <details class="por-que">
            <summary>¿Por qué lo veo?</summary>
            <ul>${rel.motivos.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
          </details>
        </div>
        ${respuestasHTML(pub)}
      </article>`;
  }

  /* ---------- PINTAR ---------- */

  function pintarFiltros() {
    zonaFiltros.innerHTML = FILTROS.map((f) =>
      `<button class="chip" type="button" data-filtro="${f.id}" aria-pressed="${f.id === filtro}">${f.texto}</button>`
    ).join("");
  }

  function pintarLista() {
    const resultado = filtradas();
    contador.textContent = `${resultado.length} ${resultado.length === 1 ? "publicación" : "publicaciones"}`;
    lista.innerHTML = resultado.length
      ? resultado.map(tarjetaHTML).join("")
      : `<p class="vacio">${filtro === "guardados" ? "Aún no has guardado nada. Usa «Guardar» en los análisis." : filtro === "mias" ? "Aún no has publicado nada. Prueba con una pregunta o un análisis." : "No hay publicaciones de este tipo."}</p>`;
  }

  // Volver a pintar solo una tarjeta (no se pierde lo escrito en otras)
  function repintarTarjeta(id) {
    const pub = todas().find((p) => p.id === id);
    const actual = document.getElementById(`pub-${id}`);
    if (pub && actual) actual.outerHTML = tarjetaHTML({ pub, rel: relevancia(pub) });
  }

  function pintarIzquierda() {
    const yo = Confianza.perfil("yo");
    const c = Confianza.calcular(yo);
    const paso = Confianza.siguientePaso(yo);
    const estado = Estado.leer();
    const club = buscarClub(yo.club);

    izquierda.innerHTML = `
      <section class="tarjeta mini-perfil">
        ${avatarHTML(yo, "l", c.nivel >= 2)}
        <h2><a href="perfil.html">${esc(yo.nombre)}</a></h2>
        <p class="texto-secundario">${esc(yo.rol)} · ${esc(club.nombre)}</p>
        ${insigniaConfianza(c)}
        <div class="progreso progreso--verificado" role="img" aria-label="Confianza ${c.porcentaje} por ciento">
          <div class="progreso__relleno" style="width: ${c.porcentaje}%"></div>
        </div>
        <p class="texto-secundario">${c.porcentaje} % de confianza</p>
        ${paso ? `<a class="mini-perfil__paso" href="perfil.html">${icono("flecha")} ${esc(paso.texto)}</a>` : ""}
        ${yo.disponible ? `<span class="insignia">${icono("rayo")} Disponible</span>` : ""}
      </section>

      <nav class="tarjeta tarjeta--compacta atajos" aria-label="Atajos">
        <ul>
          <li><button type="button" data-filtro="guardados">${icono("marcador")} Guardados <span>${estado.guardados.length}</span></button></li>
          <li><button type="button" data-filtro="mias">${icono("mensaje")} Mis publicaciones <span>${estado.publicaciones_nuevas.length}</span></button></li>
          <li><a href="oportunidades.html">${icono("maletin")} Mis candidaturas <span>${estado.candidaturas.length}</span></a></li>
          <li><a href="encuentros.html">${icono("calendario")} Eventos <span>${estado.inscripciones.length}</span></a></li>
        </ul>
      </nav>`;
  }

  // Nivel de La Temporada a partir de los puntos (el Bloque 3 lo amplía)
  function nivelTemporada(puntos) {
    const niveles = DATOS.temporada.niveles;
    let actual = niveles[0];
    niveles.forEach((n) => { if (puntos >= n.minimo) actual = n; });
    const siguiente = niveles[niveles.indexOf(actual) + 1];
    const progreso = siguiente ? Math.round(((puntos - actual.minimo) / (siguiente.minimo - actual.minimo)) * 100) : 100;
    return { actual, siguiente, progreso };
  }

  function pintarDerecha() {
    const yo = Confianza.perfil("yo");
    const estado = Estado.leer();
    const t = DATOS.temporada;
    const { actual, siguiente, progreso } = nivelTemporada(estado.puntos);
    const reto = t.retos.find((r) =>
      r.fase === "jornada" && !estado.retos_completados.includes(r.id) && (!r.roles || r.roles.includes(yo.rol)));

    const paraMi = DATOS.oportunidades.filter((op) => op.rol === yo.rol).slice(0, 3);
    const avalables = DATOS.profesionales
      .filter((p) => p.id !== "yo")
      .map((p) => Confianza.perfil(p.id))
      .filter((p) => p.trayectoria.some((_, i) => Confianza.puedoAvalar(p, i)))
      .slice(0, 3);

    derecha.innerHTML = `
      <section class="tarjeta tarjeta--temporada mini-temporada">
        <p class="antetitulo">${esc(t.nombre)} · Jornada ${t.jornada_actual}</p>
        <h2>${icono("trofeo")} ${esc(actual.nombre)}</h2>
        <p>${estado.puntos} puntos${siguiente ? ` · ${siguiente.minimo - estado.puntos} para ${esc(siguiente.nombre)}` : ""}</p>
        <div class="progreso progreso--temporada"><div class="progreso__relleno" style="width: ${progreso}%"></div></div>
        ${reto ? `
          <div class="mini-temporada__reto">
            <p class="antetitulo">Reto de la jornada</p>
            <p><strong>${esc(reto.titulo)}</strong> · +${reto.puntos} pts</p>
          </div>` : ""}
        <a class="btn btn--temporada btn--pequeno" href="temporada.html">Ver La Temporada</a>
      </section>

      <section class="tarjeta tarjeta--compacta">
        <h2 class="tarjeta__titulo">Para tu rol <a href="oportunidades.html">Ver todas</a></h2>
        <ul class="mini-lista">
          ${paraMi.map((op) => {
            const req = Candidaturas.requisito(op.id);
            const club = buscarClub(op.club);
            return `
              <li>
                ${escudoHTML(club, "s")}
                <div>
                  <a href="oportunidades.html#${op.id}"><strong>${esc(op.puesto)}</strong></a>
                  <span class="texto-secundario">${esc(club.nombre)}</span>
                  <span class="requisito requisito--${req.cumple ? "ok" : "no"}">${icono(req.cumple ? "checkCirculo" : "candado")} ${req.minimo === 0 ? "Sin nivel mínimo" : `Pide confianza ${req.nombreMinimo.toLowerCase()}`}</span>
                </div>
              </li>`;
          }).join("")}
        </ul>
      </section>

      ${avalables.length ? `
      <section class="tarjeta tarjeta--compacta">
        <h2 class="tarjeta__titulo">Puedes avalar a</h2>
        <ul class="mini-lista">
          ${avalables.map((p) => `
            <li>
              ${avatarHTML(p, "s")}
              <div>
                <a href="perfil.html?id=${esc(p.id)}"><strong>${esc(p.nombre)}</strong></a>
                <span class="texto-secundario">Coincidisteis en ${esc(buscarClub(p.club).nombre)}</span>
              </div>
            </li>`).join("")}
        </ul>
      </section>` : ""}`;
  }

  function pintarTodo() {
    pintarFiltros();
    pintarIzquierda();
    pintarLista();
    pintarDerecha();
  }

  /* ---------- ACCIONES ---------- */

  document.addEventListener("click", (evento) => {
    // Filtros (chips de arriba y atajos de la izquierda)
    const botonFiltro = evento.target.closest("[data-filtro]");
    if (botonFiltro) {
      filtro = botonFiltro.dataset.filtro;
      pintarFiltros();
      pintarLista();
      return;
    }

    const boton = evento.target.closest("[data-accion]");
    if (!boton || !boton.dataset.id) return;
    const id = boton.dataset.id;
    const pub = todas().find((p) => p.id === id);
    if (!pub) return;

    switch (boton.dataset.accion) {
      case "util": {
        Estado.actualizar((e) => {
          e.utiles = e.utiles.includes(id) ? e.utiles.filter((u) => u !== id) : [...e.utiles, id];
        });
        repintarTarjeta(id);
        break;
      }
      case "guardar": {
        let guardado;
        Estado.actualizar((e) => {
          guardado = !e.guardados.includes(id);
          e.guardados = guardado ? [...e.guardados, id] : e.guardados.filter((g) => g !== id);
        });
        avisar(guardado ? "Guardado en tu biblioteca" : "Quitado de guardados");
        repintarTarjeta(id);
        pintarIzquierda();
        break;
      }
      case "apuntarme": {
        let apuntado;
        Estado.actualizar((e) => {
          apuntado = !e.inscripciones.includes(pub.evento);
          e.inscripciones = apuntado ? [...e.inscripciones, pub.evento] : e.inscripciones.filter((i) => i !== pub.evento);
        });
        avisar(apuntado ? "Te has apuntado al encuentro" : "Ya no estás apuntado");
        repintarTarjeta(id);
        pintarIzquierda();
        break;
      }
      case "proponer": {
        const resultado = Candidaturas.postular(pub.oportunidad);
        if (resultado.ok) {
          avisar(`Propuesta enviada a ${buscarClub(pub.club).nombre} con tu perfil verificado`, "verificado");
          repintarTarjeta(id);
          pintarIzquierda();
          pintarDerecha();
        } else {
          avisar(resultado.motivo);
        }
        break;
      }
      case "recomendar":
        avisar("Demo: elegirías a alguien de tu red para recomendarle esta oferta");
        break;
      case "responder": {
        if (respuestasAbiertas.has(id)) respuestasAbiertas.delete(id);
        else respuestasAbiertas.add(id);
        repintarTarjeta(id);
        if (respuestasAbiertas.has(id)) document.getElementById(`resp-${id}`).focus();
        break;
      }
    }
  });

  // Enviar una respuesta
  lista.addEventListener("submit", (evento) => {
    const formulario = evento.target.closest(".respuesta-form");
    if (!formulario) return;
    evento.preventDefault();
    const id = formulario.dataset.pub;
    const texto = formulario.querySelector("textarea").value.trim();
    if (texto.length < 3) {
      formulario.querySelector("textarea").focus();
      return;
    }
    Estado.actualizar((e) => { e.respuestas.push({ pub: id, texto, fecha: DATOS.hoy }); });
    respuestasAbiertas.delete(id);
    repintarTarjeta(id);
    avisar("Respuesta publicada. Si la marcan como útil, sumas reputación");
  });

  // Publicar algo nuevo
  const formPublicar = document.getElementById("form-publicar");
  const errorPublicar = document.getElementById("publicar-error");

  formPublicar.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const titulo = formPublicar.titulo.value.trim();
    const texto = formPublicar.texto.value.trim();
    const tipo = formPublicar.tipo.value;

    if (titulo.length < 8) {
      errorPublicar.textContent = "Escribe un título de al menos 8 caracteres.";
      formPublicar.titulo.setAttribute("aria-invalid", "true");
      formPublicar.titulo.focus();
      return;
    }
    errorPublicar.textContent = "";
    formPublicar.titulo.removeAttribute("aria-invalid");

    const yo = buscarProfesional("yo");
    const nueva = {
      id: `mia-${Date.now()}`,
      tipo,
      autor: "yo",
      fecha: DATOS.hoy,
      titulo,
      texto,
      roles: [yo.rol],
      utiles: 0,
      respuestas: 0,
    };
    Estado.actualizar((e) => { e.publicaciones_nuevas.unshift(nueva); });

    formPublicar.reset();
    filtro = "todo";
    selectorOrden.value = "relevancia";
    pintarTodo();
    avisar("Publicado en la Mesa de trabajo");
    document.getElementById(`pub-${nueva.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  selectorOrden.addEventListener("change", pintarLista);

  // Si llega un aval aceptado mientras se está en la mesa, se actualizan los laterales
  window.addEventListener("estado:cambio", () => {
    pintarIzquierda();
    pintarDerecha();
  });

  pintarTodo();
});
