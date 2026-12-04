/* ==========================================================
   candidaturas.js — Proponerse a oportunidades
   Lo usan la Mesa de trabajo (Bloque 2) y Oportunidades
   (Bloque 4). Une la confianza (Bloque 1) con las ofertas:
   cada oportunidad pide un nivel mínimo de confianza.

   Candidaturas.requisito("op1")
     → { cumple, minimo, nombreMinimo, nivel, nombreNivel }
   Candidaturas.postular("op1")
     → { ok: true }  o  { ok: false, motivo }
   Candidaturas.enviada("op1") → true / false
   Candidaturas.de("op1")      → la candidatura o undefined

   Estados de una candidatura:
     enviada → vista (el club ha abierto tu perfil)
   En la demo, el club "la ve" a los pocos segundos.
   ========================================================== */

const Candidaturas = (() => {
  function requisito(idOportunidad) {
    const oportunidad = buscarOportunidad(idOportunidad);
    const mia = Confianza.de("yo");
    const minimo = oportunidad ? oportunidad.confianza_minima : 0;
    return {
      cumple: mia.nivel >= minimo,
      minimo,
      nombreMinimo: Confianza.NIVELES[minimo].nombre,
      nivel: mia.nivel,
      nombreNivel: mia.nombre,
    };
  }

  function enviada(idOportunidad) {
    return Estado.leer().candidaturas.some((c) => c.oportunidad === idOportunidad);
  }

  function de(idOportunidad) {
    return Estado.leer().candidaturas.find((c) => c.oportunidad === idOportunidad);
  }

  // Demo: el club abre el perfil a los pocos segundos
  let temporizador = null;

  function procesar() {
    const pendientes = Estado.leer().candidaturas.filter((c) => c.estado === "enviada");
    if (!pendientes.length) return;
    Estado.actualizar((e) => {
      e.candidaturas.forEach((c) => { if (c.estado === "enviada") c.estado = "vista"; });
    });
    pendientes.forEach((c) => {
      const op = buscarOportunidad(c.oportunidad);
      avisar(`${buscarClub(op.club).nombre} ha visto tu perfil verificado`, "verificado");
    });
  }

  function postular(idOportunidad) {
    if (enviada(idOportunidad)) return { ok: false, motivo: "Ya te has propuesto a esta oportunidad." };
    const req = requisito(idOportunidad);
    if (!req.cumple) {
      return { ok: false, motivo: `Pide confianza ${req.nombreMinimo.toLowerCase()} y tienes ${req.nombreNivel.toLowerCase()}.` };
    }
    Estado.actualizar((e) => {
      e.candidaturas.push({ oportunidad: idOportunidad, fecha: DATOS.hoy, estado: "enviada" });
    });
    clearTimeout(temporizador);
    temporizador = setTimeout(procesar, 3000);
    return { ok: true };
  }

  return { requisito, enviada, de, postular, procesar };
})();
