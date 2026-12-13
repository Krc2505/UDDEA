/* ==========================================================
   estado.js — Memoria de la demo (localStorage)
   ----------------------------------------------------------
   El prototipo no tiene servidor. Para que lo que hace el
   usuario se mantenga al cambiar de página (pedir un aval,
   completar un reto, marcar algo como útil...), se guarda en
   el navegador con localStorage.

   Uso:
     const estado = Estado.leer();          // leer todo
     Estado.actualizar((e) => { e.guardados.push("pub3"); });  // cambiar
     Estado.reiniciar();                    // volver al inicio

   Cada vez que cambia, se lanza el evento "estado:cambio"
   para que la página pueda repintarse:
     window.addEventListener("estado:cambio", pintar);
   ========================================================== */

const Estado = (() => {
  const CLAVE = "uddea-demo-v2"; // v2: cambia el formato de La Temporada

  // Estado inicial de la demo: cómo empieza el usuario "yo"
  const INICIAL = {
    version: 1,
    perfil: {},               // cambios del usuario sobre su ficha (Bloque 1)
    avales_pedidos: [],       // [{ etapa, a: idProfesional, estado }] (Bloque 1)
    avales_dados: [],         // ids de profesionales que he avalado (Bloque 1)
    utiles: [],               // ids de publicaciones marcadas como útiles (Bloque 2)
    respuestas: [],           // respuestas escritas por el usuario (Bloque 2)
    publicaciones_nuevas: [], // publicaciones creadas por el usuario (Bloque 2)
    guardados: [],            // publicaciones guardadas (Bloque 2)
    inscripciones: [],        // eventos a los que se ha apuntado (Bloque 2)
    retos_completados: ["r1", "r2"], // retos ya cumplidos y anunciados (Bloque 3)
    mercado_simulado: false,  // demo: abrir el mercado antes de tiempo (Bloque 3)
    candidaturas: [],         // oportunidades a las que se ha postulado (Bloque 4)
  };

  // Copia profunda sencilla (para no modificar INICIAL por error)
  const copiar = (objeto) => JSON.parse(JSON.stringify(objeto));

  // Si localStorage no está disponible (modo privado estricto),
  // se usa esta variable y la demo funciona igual mientras no se recargue.
  let memoria = null;

  function leer() {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado) {
        // Se mezcla con INICIAL por si añadimos campos nuevos más adelante
        return { ...copiar(INICIAL), ...JSON.parse(guardado) };
      }
    } catch (error) {
      if (memoria) return copiar(memoria);
    }
    return copiar(INICIAL);
  }

  function guardar(estado) {
    memoria = copiar(estado);
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch (error) {
      // Sin localStorage: nos quedamos con la copia en memoria
    }
    window.dispatchEvent(new CustomEvent("estado:cambio", { detail: estado }));
  }

  // Lee, aplica el cambio y guarda en un solo paso
  function actualizar(cambio) {
    const estado = leer();
    cambio(estado);
    guardar(estado);
    return estado;
  }

  function reiniciar() {
    memoria = null;
    try {
      localStorage.removeItem(CLAVE);
    } catch (error) {
      // Nada que borrar
    }
  }

  return { leer, guardar, actualizar, reiniciar };
})();
