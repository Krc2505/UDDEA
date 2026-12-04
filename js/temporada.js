/* ==========================================================
   temporada.js — La Temporada (Bloque 3)
   ----------------------------------------------------------
   QUÉ LA HACE DISTINTA DE "PUNTOS E INSIGNIAS"
   1. Está organizada como una temporada de fútbol:
        Pretemporada → Jornadas semanales → Mercado de fichajes
   2. Los retos NO se marcan a mano: se completan solos al
      hacer la acción real (pedir un aval, responder en la
      Mesa, proponerse a una necesidad...).
   3. Los retos se adaptan al rol y al OBJETIVO DE CARRERA,
      con un plan de pasos hacia ese objetivo.
   4. Las recompensas tienen valor profesional:
        - entrar en la CONVOCATORIA que ven los clubes
        - desbloquear plantillas y guías del sector
        - insignias que se ven en el perfil
   5. Un reto completado no se pierde aunque luego se deshaga
      la acción (como un partido ganado).

   Uso:
     Temporada.resumen()      → puntos, nivel, racha, insignias...
     Temporada.retos()        → cada reto con su estado
     Temporada.convocatoria() → quién entra esta jornada
     Temporada.plan()         → pasos hacia el objetivo
     Temporada.sincronizar()  → anuncia los retos recién cumplidos
   ========================================================== */

const Temporada = (() => {
  const T = DATOS.temporada;

  /* ---------- Mercado de fichajes ---------- */

  // La ventana que está abierta, o la próxima en abrirse
  function ventana() {
    const abierta = T.ventanas.find((v) => v.inicio <= DATOS.hoy && DATOS.hoy <= v.fin);
    const proxima = T.ventanas.find((v) => v.inicio > DATOS.hoy);
    const simulada = Estado.leer().mercado_simulado;
    const actual = abierta || proxima;
    return {
      ...actual,
      abierta: Boolean(abierta) || simulada,
      simulada: simulada && !abierta,
      dias: abierta ? 0 : diasEntre(DATOS.hoy, actual.inicio),
    };
  }

  /* ---------- ¿Se cumple cada reto? ----------
     Cada "accion" de datos.js tiene aquí su comprobación.
     Devuelve el progreso: { actual, meta }.                    */

  function comprobar(reto) {
    const e = Estado.leer();
    const yo = Confianza.perfil("yo");
    const meta = reto.meta || 1;
    const sí = (condicion) => ({ actual: condicion ? meta : 0, meta });

    switch (reto.accion) {
      case "completar_ficha":
        return sí(Boolean(yo.resumen) && yo.competencias.length >= 3 && yo.idiomas.length >= 1);
      case "definir_objetivo":
        return sí(Boolean(yo.objetivo));
      case "pedir_aval":
        return sí(Confianza.calcular(yo).actualAvalada);
      case "responder":
        return { actual: Math.min(e.respuestas.length, meta), meta };
      case "publicar_analisis":
        return sí(e.publicaciones_nuevas.some((p) => p.tipo === "analisis"));
      case "avalar":
        return { actual: Math.min(e.avales_dados.length, meta), meta };
      case "marcar_util":
        return { actual: Math.min(e.utiles.length, meta), meta };
      case "disponible":
        return sí(Boolean(yo.disponible));
      case "proponerse":
        return { actual: Math.min(e.candidaturas.length, meta), meta };
      default:
        return { actual: 0, meta };
    }
  }

  // Dónde se hace cada reto (para el botón "Hacerlo")
  const DONDE = {
    completar_ficha: { texto: "Ir a mi perfil", destino: "pages/perfil.html" },
    definir_objetivo: { texto: "Ir a mi perfil", destino: "pages/perfil.html" },
    pedir_aval: { texto: "Pedir el aval", destino: "pages/perfil.html" },
    responder: { texto: "Ver preguntas", destino: "pages/feed.html?filtro=pregunta" },
    publicar_analisis: { texto: "Publicar en la Mesa", destino: "pages/feed.html" },
    avalar: { texto: "Ver a quién avalar", destino: "pages/perfil.html" },
    marcar_util: { texto: "Ir a la Mesa", destino: "pages/feed.html" },
    disponible: { texto: "Activarlo en mi perfil", destino: "pages/perfil.html" },
    proponerse: { texto: "Ver oportunidades", destino: "pages/oportunidades.html" },
  };

  function retos() {
    const yo = buscarProfesional("yo");
    const e = Estado.leer();
    const mercado = ventana();

    return T.retos
      .filter((r) => !r.roles || r.roles.includes(yo.rol)) // adaptados al rol
      .map((reto) => {
        const progreso = comprobar(reto);
        const bloqueado = reto.fase === "mercado" && !mercado.abierta;
        const yaAnunciado = e.retos_completados.includes(reto.id);
        const completado = yaAnunciado || (!bloqueado && progreso.actual >= progreso.meta);
        return { ...reto, progreso, bloqueado: bloqueado && !completado, completado, donde: DONDE[reto.accion] };
      });
  }

  /* ---------- Puntos, nivel, racha, insignias ---------- */

  function nivelDe(puntos) {
    let actual = T.niveles[0];
    T.niveles.forEach((n) => { if (puntos >= n.minimo) actual = n; });
    const siguiente = T.niveles[T.niveles.indexOf(actual) + 1] || null;
    const progreso = siguiente
      ? Math.round(((puntos - actual.minimo) / (siguiente.minimo - actual.minimo)) * 100)
      : 100;
    return { actual, siguiente, progreso, faltan: siguiente ? siguiente.minimo - puntos : 0 };
  }

  function resumen() {
    const lista = retos();
    const hechos = lista.filter((r) => r.completado);
    const puntos = T.puntos_previos + hechos.reduce((s, r) => s + r.puntos, 0);
    const jornadaCumplida = hechos.some((r) => r.fase === "jornada");
    return {
      puntos,
      ...nivelDe(puntos),
      racha: T.racha_previa + (jornadaCumplida ? 1 : 0),
      jornadaCumplida,
      insignias: hechos.filter((r) => r.insignia).map((r) => r.insignia),
      recursos: T.recursos.map((rec) => ({
        ...rec,
        desbloqueado: hechos.some((r) => r.desbloquea === rec.id),
        reto: T.retos.find((r) => r.desbloquea === rec.id),
      })),
      hechos: hechos.length,
      total: lista.length,
    };
  }

  /* ---------- La Convocatoria ----------
     Lista semanal de perfiles activos que ven los clubes.
     Para entrar hay que cumplir 3 condiciones.            */

  function criteriosDe(profesional, esUsuario) {
    const confianza = Confianza.calcular(profesional);
    return [
      { texto: "Disponible en el mercado", ok: Boolean(profesional.disponible), destino: "pages/perfil.html" },
      { texto: "Confianza media o más", ok: confianza.nivel >= 2, destino: "pages/perfil.html" },
      {
        texto: "Un reto de la jornada completado",
        // Para el resto de perfiles de la demo se da por hecho
        ok: esUsuario ? resumen().jornadaCumplida : true,
        destino: "pages/temporada.html#retos",
      },
    ];
  }

  function convocatoria() {
    const yo = Confianza.perfil("yo");
    const misCriterios = criteriosDe(yo, true);
    const estoyDentro = misCriterios.every((c) => c.ok);

    const otros = DATOS.profesionales
      .filter((p) => p.id !== "yo")
      .map((p) => Confianza.perfil(p.id))
      .filter((p) => criteriosDe(p, false).every((c) => c.ok));

    return {
      jornada: T.jornada_actual,
      misCriterios,
      estoyDentro,
      convocados: estoyDentro ? [yo, ...otros] : otros,
    };
  }

  /* ---------- Plan hacia el objetivo de carrera ---------- */

  function plan() {
    const yo = Confianza.perfil("yo");
    const e = Estado.leer();
    const confianza = Confianza.calcular(yo);
    const conv = convocatoria();
    const propuestoEnMiRol = e.candidaturas.some((c) => {
      const op = buscarOportunidad(c.oportunidad);
      return op && op.rol === yo.rol;
    });

    return {
      objetivo: yo.objetivo,
      pasos: [
        { texto: "Llegar a confianza media", detalle: "Los clubes de categoría alta la piden.", ok: confianza.nivel >= 2, destino: "pages/perfil.html" },
        { texto: "Enseñar tu trabajo", detalle: "Publica un análisis en la Mesa de trabajo.", ok: e.publicaciones_nuevas.some((p) => p.tipo === "analisis"), destino: "pages/feed.html" },
        { texto: "Entrar en la Convocatoria", detalle: "Que los clubes te vean esta jornada.", ok: conv.estoyDentro, destino: "pages/temporada.html#convocatoria" },
        { texto: "Proponerte a una necesidad de tu rol", detalle: "Da el paso con tu perfil verificado.", ok: propuestoEnMiRol, destino: "pages/oportunidades.html" },
      ],
    };
  }

  /* ---------- Anunciar lo recién conseguido ---------- */

  function sincronizar() {
    const e = Estado.leer();
    const nuevos = retos().filter((r) => r.completado && !e.retos_completados.includes(r.id));
    if (!nuevos.length) return;

    // Nivel antes de anunciar: solo con los retos ya anunciados
    const puntosAntes = T.puntos_previos + T.retos
      .filter((r) => e.retos_completados.includes(r.id))
      .reduce((s, r) => s + r.puntos, 0);
    const antes = nivelDe(puntosAntes);

    Estado.actualizar((estado) => {
      nuevos.forEach((r) => estado.retos_completados.push(r.id));
    });
    const despues = resumen();

    nuevos.forEach((r) => {
      let texto = `Reto cumplido: «${r.titulo}» · +${r.puntos} puntos`;
      if (r.insignia) texto += ` · Insignia «${r.insignia}»`;
      if (r.desbloquea) texto += " · Recurso desbloqueado";
      avisar(texto);
    });
    if (despues.actual.nombre !== antes.actual.nombre) {
      avisar(`¡Subes de nivel en La Temporada: ${despues.actual.nombre}!`);
    }
  }

  // Demo: abrir o cerrar el mercado sin esperar a enero
  function simularMercado(abrir) {
    Estado.actualizar((e) => { e.mercado_simulado = abrir; });
  }

  return { ventana, retos, resumen, nivelDe, convocatoria, plan, sincronizar, simularMercado };
})();
