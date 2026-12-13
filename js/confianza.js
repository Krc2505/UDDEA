/* ==========================================================
   confianza.js — Trayectoria verificada (Bloque 1)
   ----------------------------------------------------------
   LA REGLA (explicable en una diapositiva)

   1. Una carrera se divide en ETAPAS: club + cargo + años.
   2. Una etapa la puede AVALAR solo alguien que estuvo en
      ese mismo club en años que se solapan, y que tiene a
      su vez su perfil verificado (al menos 1 etapa avalada).
   3. Si el club está verificado en UDDEA, puede CONFIRMAR
      la etapa.
   4. Cada etapa suma hasta 3 PUNTOS:
        +1 primer aval · +1 segundo aval · +1 confirmación del club
   5. Confianza = puntos conseguidos / puntos posibles.
        Nivel 0 · Sin verificar  → 0 puntos
        Nivel 1 · Básica         → algún punto
        Nivel 2 · Media          → ≥ 50 % y la etapa actual avalada
        Nivel 3 · Alta           → ≥ 80 % y todas las etapas avaladas

   Las oportunidades piden un nivel mínimo (Bloque 4).

   LA DEMO
   - Los datos de partida están en js/datos.js.
   - Lo que hace el usuario (pedir avales, avalar a otros,
     marcarse disponible) se guarda con Estado (estado.js).
   - Este módulo junta ambas cosas: la "trayectoria efectiva".
   - Para poder enseñar la demo, una solicitud de aval se
     acepta sola a los pocos segundos.
   ========================================================== */

const Confianza = (() => {
  const NIVELES = [
    { nivel: 0, nombre: "Sin verificar", descripcion: "Ninguna etapa avalada todavía." },
    { nivel: 1, nombre: "Básica", descripcion: "Alguna etapa avalada." },
    { nivel: 2, nombre: "Media", descripcion: "La mitad de los puntos y la etapa actual avalada." },
    { nivel: 3, nombre: "Alta", descripcion: "Casi todos los puntos y toda la trayectoria avalada." },
  ];

  const PUNTOS_POR_ETAPA = 3;
  const ANIO_ACTUAL = Number(DATOS.hoy.slice(0, 4));
  const SEGUNDOS_RESPUESTA_DEMO = 2.5;

  /* ----- Ayudas internas ----------------------------- */

  const finDe = (etapa) => etapa.hasta ?? ANIO_ACTUAL;

  // ¿Dos etapas son del mismo club y sus años se solapan?
  function coinciden(a, b) {
    return a.club === b.club && a.desde <= finDe(b) && b.desde <= finDe(a);
  }

  // Perfil verificado según los datos de partida (evita bucles)
  function verificadoBase(profesional) {
    return profesional.trayectoria.some((etapa) => etapa.avales.length > 0);
  }

  /* ----- Perfil efectivo (datos + lo que hizo el usuario) ---- */

  function perfil(id) {
    const base = buscarProfesional(id);
    if (!base) return null;

    const estado = Estado.leer();
    const copia = JSON.parse(JSON.stringify(base));

    if (id === "yo") {
      Object.assign(copia, estado.perfil); // p. ej. disponible
      estado.avales_pedidos
        .filter((pedido) => pedido.estado === "aceptado")
        .forEach((pedido) => {
          const etapa = copia.trayectoria[pedido.etapa];
          if (!etapa) return;
          if (pedido.tipo === "club") etapa.club_confirma = true;
          else if (!etapa.avales.includes(pedido.a)) etapa.avales.push(pedido.a);
        });
    } else {
      estado.avales_dados
        .filter((dado) => dado.prof === id)
        .forEach((dado) => {
          const etapa = copia.trayectoria[dado.etapa];
          if (etapa && !etapa.avales.includes("yo")) etapa.avales.push("yo");
        });
    }
    return copia;
  }

  /* ----- Cálculo ---------------------------------------- */

  // Avales que cumplen la regla 2
  function avalesValidos(profesional, etapa) {
    return etapa.avales.filter((idAvalista) => {
      const avalista = buscarProfesional(idAvalista);
      return (
        avalista &&
        avalista.id !== profesional.id &&
        verificadoBase(avalista) &&
        avalista.trayectoria.some((otra) => coinciden(otra, etapa))
      );
    });
  }

  function calcular(profesional) {
    const etapas = profesional.trayectoria.map((etapa, indice) => {
      const avales = avalesValidos(profesional, etapa);
      const club = buscarClub(etapa.club);
      const confirmada = Boolean(etapa.club_confirma && club.verificado);
      const puntos = Math.min(avales.length, 2) + (confirmada ? 1 : 0);
      let estadoEtapa = "sin-avalar";
      if (confirmada) estadoEtapa = "confirmada";
      else if (avales.length) estadoEtapa = "avalada";
      return { ...etapa, indice, avales, confirmada, puntos, estado: estadoEtapa, clubDatos: club };
    });

    const puntos = etapas.reduce((suma, e) => suma + e.puntos, 0);
    const maximo = etapas.length * PUNTOS_POR_ETAPA;
    const porcentaje = maximo ? Math.round((puntos / maximo) * 100) : 0;
    const todasAvaladas = etapas.every((e) => e.avales.length > 0);
    const actual = etapas.find((e) => e.hasta === null) || etapas[0];
    const actualAvalada = Boolean(actual && actual.avales.length > 0);

    let nivel = 0;
    if (puntos > 0) nivel = 1;
    if (porcentaje >= 50 && actualAvalada) nivel = 2;
    if (porcentaje >= 80 && todasAvaladas) nivel = 3;

    return { ...NIVELES[nivel], puntos, maximo, porcentaje, etapas, todasAvaladas, actualAvalada };
  }

  // Atajo: calcular por id
  function de(id) {
    const p = perfil(id);
    return p ? calcular(p) : null;
  }

  // La acción que más sube la confianza ahora mismo
  function siguientePaso(profesional) {
    const resultado = calcular(profesional);
    const pedidos = Estado.leer().avales_pedidos;
    const pendiente = (indice, tipo) =>
      pedidos.some((p) => p.etapa === indice && p.tipo === tipo && p.estado === "pendiente");

    // Prioridad: la etapa actual sin aval, luego otras sin aval,
    // luego confirmaciones de club, luego segundos avales.
    const ordenadas = [...resultado.etapas].sort((a, b) => (b.hasta === null) - (a.hasta === null));

    for (const etapa of ordenadas) {
      if (etapa.avales.length === 0 && !pendiente(etapa.indice, "aval") && candidatos(profesional, etapa.indice).length) {
        return { tipo: "aval", etapa, texto: `Pide un aval para tu etapa en ${etapa.clubDatos.nombre}`, puntos: 1 };
      }
    }
    for (const etapa of ordenadas) {
      if (!etapa.confirmada && etapa.clubDatos.verificado && !pendiente(etapa.indice, "club")) {
        return { tipo: "club", etapa, texto: `Pide a ${etapa.clubDatos.nombre} que confirme tu etapa`, puntos: 1 };
      }
    }
    for (const etapa of ordenadas) {
      if (etapa.avales.length === 1 && !pendiente(etapa.indice, "aval") && candidatos(profesional, etapa.indice).length) {
        return { tipo: "aval", etapa, texto: `Consigue un segundo aval en ${etapa.clubDatos.nombre}`, puntos: 1 };
      }
    }
    return null;
  }

  /* ----- Quién puede avalar ----------------------------- */

  // Personas que coincidieron en esa etapa y aún no la avalan
  function candidatos(profesional, indiceEtapa) {
    const etapa = profesional.trayectoria[indiceEtapa];
    if (!etapa) return [];
    const yaPedidos = Estado.leer().avales_pedidos
      .filter((p) => p.etapa === indiceEtapa && p.tipo === "aval")
      .map((p) => p.a);

    return DATOS.profesionales.filter(
      (otro) =>
        otro.id !== profesional.id &&
        verificadoBase(otro) &&
        !etapa.avales.includes(otro.id) &&
        !yaPedidos.includes(otro.id) &&
        otro.trayectoria.some((suya) => coinciden(suya, etapa))
    );
  }

  // ¿Puede el usuario de la demo avalar esta etapa de otra persona?
  function puedoAvalar(profesional, indiceEtapa) {
    if (profesional.id === "yo") return false;
    const etapa = profesional.trayectoria[indiceEtapa];
    const yo = buscarProfesional("yo");
    return Boolean(
      etapa &&
      !etapa.avales.includes("yo") &&
      yo.trayectoria.some((mia) => coinciden(mia, etapa))
    );
  }

  // Etapas en las que el usuario coincidió con otra persona
  function coincidenciasConmigo(profesional) {
    const yo = buscarProfesional("yo");
    return profesional.trayectoria
      .map((etapa, indice) => ({ etapa, indice }))
      .filter(({ etapa }) => yo.trayectoria.some((mia) => coinciden(mia, etapa)));
  }

  /* ----- Acciones (guardan en Estado) ------------------- */

  function pedirAval(indiceEtapa, idAvalista) {
    Estado.actualizar((e) => {
      e.avales_pedidos.push({ etapa: indiceEtapa, a: idAvalista, tipo: "aval", estado: "pendiente" });
    });
    programarRespuesta();
  }

  function pedirConfirmacionClub(indiceEtapa) {
    const etapa = buscarProfesional("yo").trayectoria[indiceEtapa];
    Estado.actualizar((e) => {
      e.avales_pedidos.push({ etapa: indiceEtapa, a: etapa.club, tipo: "club", estado: "pendiente" });
    });
    programarRespuesta();
  }

  function avalar(idProfesional, indiceEtapa) {
    Estado.actualizar((e) => {
      const repetido = e.avales_dados.some((d) => d.prof === idProfesional && d.etapa === indiceEtapa);
      if (!repetido) e.avales_dados.push({ prof: idProfesional, etapa: indiceEtapa });
    });
  }

  // Demo: las solicitudes pendientes se aceptan solas
  let temporizador = null;

  function programarRespuesta() {
    clearTimeout(temporizador);
    temporizador = setTimeout(procesarPendientes, SEGUNDOS_RESPUESTA_DEMO * 1000);
  }

  function procesarPendientes() {
    const estado = Estado.leer();
    const pendientes = estado.avales_pedidos.filter((p) => p.estado === "pendiente");
    if (!pendientes.length) return;

    Estado.actualizar((e) => {
      e.avales_pedidos.forEach((p) => {
        if (p.estado === "pendiente") p.estado = "aceptado";
      });
    });

    const yo = buscarProfesional("yo");
    pendientes.forEach((p) => {
      const club = buscarClub(yo.trayectoria[p.etapa].club);
      if (p.tipo === "club") {
        avisar(`${club.nombre} ha confirmado tu etapa`, "verificado");
      } else {
        const quien = buscarProfesional(p.a);
        avisar(`${quien.nombre} ha avalado tu etapa en ${club.nombre}`, "verificado");
      }
    });
  }

  return {
    NIVELES,
    PUNTOS_POR_ETAPA,
    perfil,
    calcular,
    de,
    siguientePaso,
    candidatos,
    puedoAvalar,
    coincidenciasConmigo,
    pedirAval,
    pedirConfirmacionClub,
    avalar,
    procesarPendientes,
  };
})();

/* Insignia con el nivel de confianza (Red, perfil, feed...) */
function insigniaConfianza(resultado) {
  return `<span class="nivel-confianza nivel-confianza--${resultado.nivel}" title="${resultado.puntos} de ${resultado.maximo} puntos (${resultado.porcentaje} %)">
    ${icono("escudo")} Confianza ${resultado.nombre.toLowerCase()}
  </span>`;
}
