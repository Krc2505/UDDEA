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

  function postular(idOportunidad) {
    if (enviada(idOportunidad)) return { ok: false, motivo: "Ya te has propuesto a esta oportunidad." };
    const req = requisito(idOportunidad);
    if (!req.cumple) {
      return { ok: false, motivo: `Pide confianza ${req.nombreMinimo.toLowerCase()} y tienes ${req.nombreNivel.toLowerCase()}.` };
    }
    Estado.actualizar((e) => {
      e.candidaturas.push({ oportunidad: idOportunidad, fecha: DATOS.hoy, estado: "enviada" });
    });
    return { ok: true };
  }

  return { requisito, enviada, postular };
})();
