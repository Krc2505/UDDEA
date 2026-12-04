/* ==========================================================
   datos.js — Datos de ejemplo del prototipo
   ----------------------------------------------------------
   ¿Por qué un .js y no un .json?
   Un .json se carga con fetch(), y los navegadores bloquean
   fetch() cuando la página se abre con doble clic (file://).
   Un .js se carga con <script> y funciona siempre: con doble
   clic, en un servidor local y en GitHub Pages.

   TODO ES FICTICIO: personas, clubes y publicaciones son
   inventados para la demo. No usar nombres de clubes reales.

   Contenido:
   1. Fecha de la demo y roles
   2. Clubes
   3. Profesionales (incluye al usuario de la demo, id "yo")
   4. Publicaciones de la Mesa de trabajo
   5. Oportunidades (ofertas, necesidades, becas)
   6. La Temporada (niveles, retos, recursos)
   7. Extras (mentoría, formación, encuentros)
   ========================================================== */

const DATOS = {
  /* 1. FECHA Y ROLES ------------------------------------- */
  // Fecha fija para que "hace 2 días" no cambie con el tiempo
  hoy: "2026-12-04",

  // Roles del público objetivo (PDF del reto de UDDEA)
  roles: [
    "Dirección deportiva",
    "Secretaría técnica",
    "Scouting",
    "Análisis de rendimiento",
    "Entrenador/a",
    "Coordinación de cantera",
  ],

  /* 2. CLUBES (ficticios) -------------------------------- */
  // verificado: el club tiene cuenta oficial y puede confirmar
  // las etapas de quienes trabajaron en él.
  clubes: [
    { id: "c1", nombre: "CD Meseta Central", siglas: "MC", ciudad: "Madrid", categoria: "Primera Federación", verificado: true },
    { id: "c2", nombre: "UD Puerto Azul", siglas: "PA", ciudad: "Valencia", categoria: "Segunda Federación", verificado: true },
    { id: "c3", nombre: "Atlético Guadalquivir", siglas: "AG", ciudad: "Sevilla", categoria: "Primera Federación", verificado: true },
    { id: "c4", nombre: "SD Cantábrica", siglas: "SC", ciudad: "Santander", categoria: "Segunda Federación", verificado: false },
    { id: "c5", nombre: "CF Ribera del Ebro", siglas: "RE", ciudad: "Zaragoza", categoria: "Tercera Federación", verificado: true },
    { id: "c6", nombre: "Racing Costa Brava", siglas: "CB", ciudad: "Girona", categoria: "Segunda Federación", verificado: false },
    { id: "c7", nombre: "CD Alto Duero", siglas: "AD", ciudad: "Valladolid", categoria: "Tercera Federación", verificado: false },
    { id: "c8", nombre: "Academia Fútbol Norte", siglas: "FN", ciudad: "Bilbao", categoria: "Fútbol base", verificado: true },
  ],

  /* 3. PROFESIONALES --------------------------------------
     trayectoria: etapas de la más reciente a la más antigua.
       hasta: null  → etapa actual
       avales: ids de quienes confirman esa etapa. REGLA: solo
               puede avalar quien estuvo en ese club en años
               que se solapan (lo comprueba js/confianza.js)
       club_confirma: el club (verificado) la ha confirmado
     disponible: aparece como "disponible en el mercado"
     mentor: ofrece mentoría
  -------------------------------------------------------- */
  profesionales: [
    {
      id: "yo",
      nombre: "Álex Navarro",
      rol: "Análisis de rendimiento",
      club: "c2",
      ciudad: "Valencia",
      resumen: "Analista de vídeo y datos. Preparo informes de rival y seguimiento de rendimiento para cuerpo técnico.",
      objetivo: "Analista de primer equipo en Primera Federación",
      competencias: ["Análisis de vídeo", "Informes de rival", "Datos de rendimiento", "Scouting de laterales"],
      idiomas: ["Español", "Inglés (B2)"],
      disponible: false,
      mentor: false,
      nuevo: true,
      trayectoria: [
        { club: "c2", cargo: "Analista de rendimiento", desde: 2025, hasta: null, avales: [], club_confirma: false },
        { club: "c8", cargo: "Analista de cantera", desde: 2023, hasta: 2025, avales: ["p6"], club_confirma: true },
      ],
      formacion: ["Máster en Análisis Táctico (ejemplo)", "Grado en Ciencias del Deporte"],
    },
    {
      id: "p1",
      nombre: "Carlos Martínez",
      rol: "Dirección deportiva",
      club: "c1",
      ciudad: "Madrid",
      resumen: "Director deportivo. Construcción de plantillas con presupuesto ajustado y apuesta por la cantera.",
      competencias: ["Planificación de plantilla", "Negociación", "Gestión de presupuesto"],
      idiomas: ["Español", "Inglés (C1)"],
      disponible: false,
      mentor: true,
      trayectoria: [
        { club: "c1", cargo: "Director deportivo", desde: 2022, hasta: null, avales: ["p10", "p4"], club_confirma: true },
        { club: "c5", cargo: "Secretario técnico", desde: 2017, hasta: 2022, avales: ["p7"], club_confirma: true },
      ],
    },
    {
      id: "p2",
      nombre: "Laura Fernández",
      rol: "Secretaría técnica",
      club: "c2",
      ciudad: "Valencia",
      resumen: "Secretaria técnica. Mercado nacional, seguimiento de cedidos y relación con agentes.",
      competencias: ["Mercado nacional", "Seguimiento de cedidos", "Relación con agentes"],
      idiomas: ["Español", "Inglés (B2)", "Valenciano"],
      disponible: false,
      mentor: true,
      trayectoria: [
        { club: "c2", cargo: "Secretaria técnica", desde: 2021, hasta: null, avales: ["p9"], club_confirma: true },
        { club: "c7", cargo: "Scout", desde: 2018, hasta: 2021, avales: [], club_confirma: false },
      ],
    },
    {
      id: "p3",
      nombre: "David Romero",
      rol: "Análisis de rendimiento",
      club: "c3",
      ciudad: "Sevilla",
      resumen: "Jefe de análisis. Metodologías de análisis sin tracking para clubes con pocos recursos.",
      competencias: ["Análisis de vídeo", "Métricas de presión", "Formación de analistas"],
      idiomas: ["Español", "Portugués (B2)"],
      disponible: false,
      mentor: true,
      trayectoria: [
        { club: "c3", cargo: "Jefe de análisis", desde: 2019, hasta: null, avales: ["p8", "p10"], club_confirma: true },
        { club: "c1", cargo: "Analista", desde: 2016, hasta: 2019, avales: ["p10", "p4"], club_confirma: true },
      ],
    },
    {
      id: "p4",
      nombre: "Paula Sánchez",
      rol: "Scouting",
      club: "c6",
      ciudad: "Girona",
      resumen: "Scout de mercado nacional, especializada en Segunda y Tercera Federación.",
      competencias: ["Scouting nacional", "Informes de jugador", "Red de contactos"],
      idiomas: ["Español", "Catalán", "Inglés (B2)"],
      disponible: true,
      mentor: false,
      trayectoria: [
        { club: "c6", cargo: "Scout", desde: 2023, hasta: null, avales: [], club_confirma: false },
        { club: "c1", cargo: "Scout", desde: 2019, hasta: 2023, avales: ["p1"], club_confirma: true },
      ],
    },
    {
      id: "p5",
      nombre: "Javier Ortega",
      rol: "Entrenador/a",
      club: "c4",
      ciudad: "Santander",
      resumen: "Entrenador UEFA Pro. Equipos de transición y juego de posición.",
      competencias: ["Juego de posición", "Gestión de vestuario", "Desarrollo de jóvenes"],
      idiomas: ["Español", "Inglés (B1)"],
      disponible: false,
      mentor: false,
      trayectoria: [
        { club: "c4", cargo: "Primer entrenador", desde: 2026, hasta: null, avales: [], club_confirma: false },
        { club: "c7", cargo: "Primer entrenador", desde: 2022, hasta: 2026, avales: ["p9"], club_confirma: false },
      ],
    },
    {
      id: "p6",
      nombre: "Marta Gil",
      rol: "Coordinación de cantera",
      club: "c8",
      ciudad: "Bilbao",
      resumen: "Coordinadora metodológica de fútbol base. Itinerarios formativos por etapas.",
      competencias: ["Metodología", "Formación de entrenadores", "Captación"],
      idiomas: ["Español", "Euskera", "Inglés (B2)"],
      disponible: false,
      mentor: true,
      trayectoria: [
        { club: "c8", cargo: "Coordinadora de cantera", desde: 2019, hasta: null, avales: ["yo"], club_confirma: true },
      ],
    },
    {
      id: "p7",
      nombre: "Sergio Blanco",
      rol: "Dirección deportiva",
      club: "c5",
      ciudad: "Zaragoza",
      resumen: "Director deportivo. Ascensos con proyectos de cantera y fichajes de mercado nacional.",
      competencias: ["Proyectos deportivos", "Mercado nacional", "Cantera"],
      idiomas: ["Español"],
      disponible: false,
      mentor: false,
      trayectoria: [
        { club: "c5", cargo: "Director deportivo", desde: 2021, hasta: null, avales: ["p1"], club_confirma: true },
      ],
    },
    {
      id: "p8",
      nombre: "Nerea Ruiz",
      rol: "Scouting",
      club: "c3",
      ciudad: "Sevilla",
      resumen: "Scout en prácticas. Interesada en datos aplicados a la detección de talento.",
      competencias: ["Scouting con datos", "Informes de jugador"],
      idiomas: ["Español", "Inglés (C1)"],
      disponible: true,
      mentor: false,
      nuevo: true,
      trayectoria: [
        { club: "c3", cargo: "Scout en prácticas", desde: 2025, hasta: null, avales: ["p3"], club_confirma: true },
      ],
    },
    {
      id: "p9",
      nombre: "Iván Castro",
      rol: "Entrenador/a",
      club: "c2",
      ciudad: "Valencia",
      resumen: "Segundo entrenador. Preparación de partido y trabajo a balón parado.",
      competencias: ["Balón parado", "Preparación de partido"],
      idiomas: ["Español", "Inglés (B2)"],
      disponible: false,
      mentor: false,
      trayectoria: [
        { club: "c2", cargo: "Segundo entrenador", desde: 2024, hasta: null, avales: ["p2"], club_confirma: true },
        { club: "c7", cargo: "Entrenador juvenil", desde: 2020, hasta: 2024, avales: ["p5"], club_confirma: false },
      ],
    },
    {
      id: "p10",
      nombre: "Elena Prieto",
      rol: "Análisis de rendimiento",
      club: "c1",
      ciudad: "Madrid",
      resumen: "Analista de datos. Modelos de valoración de jugadores para la secretaría técnica.",
      competencias: ["Datos de eventos", "Modelos de valoración", "Visualización"],
      idiomas: ["Español", "Inglés (C1)"],
      disponible: true,
      mentor: true,
      trayectoria: [
        { club: "c1", cargo: "Analista de datos", desde: 2019, hasta: null, avales: ["p1", "p3"], club_confirma: true },
        { club: "c3", cargo: "Analista en prácticas", desde: 2016, hasta: 2019, avales: ["p3"], club_confirma: true },
      ],
    },
  ],

  /* 4. MESA DE TRABAJO (publicaciones) --------------------
     tipo: necesidad | oferta | analisis | pregunta | movimiento | evento
     autor: id de profesional, o "uddea" para el equipo de UDDEA
     roles: a quién le interesa (para ordenar por relevancia)
  -------------------------------------------------------- */
  publicaciones: [
    {
      id: "pub1", tipo: "necesidad", autor: "p1", club: "c1", fecha: "2026-12-03",
      titulo: "Buscamos analista de rendimiento para el primer equipo",
      texto: "Necesitamos incorporar un analista para la segunda vuelta. Valoramos experiencia en informes de rival y trabajo con cuerpo técnico.",
      roles: ["Análisis de rendimiento"], oportunidad: "op1", utiles: 18, respuestas: 3,
    },
    {
      id: "pub2", tipo: "pregunta", autor: "p8", fecha: "2026-12-03",
      titulo: "¿Qué indicadores usáis para valorar laterales en Segunda Federación?",
      texto: "Estoy preparando una plantilla de informe y no sé qué pesa más a esta categoría: duelos defensivos, centros o capacidad de repetir esfuerzos.",
      roles: ["Scouting", "Análisis de rendimiento"], utiles: 12, respuestas: 4,
    },
    {
      id: "pub3", tipo: "analisis", autor: "p3", fecha: "2026-12-02",
      titulo: "Cómo medimos la presión tras pérdida solo con vídeo",
      texto: "Comparto el método que usamos sin datos de tracking: tres indicadores, cómo etiquetarlos y una plantilla para el cuerpo técnico.",
      roles: ["Análisis de rendimiento", "Entrenador/a"], adjunto: "Plantilla de análisis (ejemplo)", utiles: 31, respuestas: 6,
    },
    {
      id: "pub4", tipo: "movimiento", autor: "p5", club: "c4", fecha: "2026-12-01",
      titulo: "Nueva etapa en SD Cantábrica",
      texto: "Me incorporo como primer entrenador. Gracias a quienes me habéis avalado estos años.",
      roles: ["Entrenador/a", "Dirección deportiva"], utiles: 9, respuestas: 2,
    },
    {
      id: "pub5", tipo: "evento", autor: "uddea", fecha: "2026-11-30",
      titulo: "Encuentro online: el mercado de invierno desde la secretaría técnica",
      texto: "Sesión de preguntas abiertas con dos secretarías técnicas de Primera y Segunda Federación.",
      roles: ["Secretaría técnica", "Dirección deportiva", "Scouting"], evento: "e1", utiles: 22, respuestas: 0,
    },
    {
      id: "pub6", tipo: "oferta", autor: "p2", club: "c2", fecha: "2026-11-29",
      titulo: "Plaza de scout para mercado nacional",
      texto: "Abrimos una plaza de scout a tiempo parcial con foco en Tercera Federación y juveniles.",
      roles: ["Scouting"], oportunidad: "op2", utiles: 14, respuestas: 5,
    },
    {
      id: "pub7", tipo: "necesidad", autor: "p7", club: "c5", fecha: "2026-11-28",
      titulo: "Entrenador/a de porteros para el Juvenil A",
      texto: "Buscamos perfil con experiencia en fútbol base y metodología propia de porteros.",
      roles: ["Entrenador/a", "Coordinación de cantera"], oportunidad: "op4", utiles: 7, respuestas: 1,
    },
    {
      id: "pub8", tipo: "pregunta", autor: "p6", fecha: "2026-11-27",
      titulo: "¿Cómo coordináis la metodología entre categorías?",
      texto: "Busco ejemplos de cómo otros clubes mantienen un mismo modelo de juego desde alevines hasta el juvenil.",
      roles: ["Coordinación de cantera", "Entrenador/a"], utiles: 16, respuestas: 7,
    },
  ],

  /* 5. OPORTUNIDADES --------------------------------------
     tipo: necesidad (un club busca) | oferta (puesto) | beca
     confianza_minima: nivel de confianza mínimo para postular
  -------------------------------------------------------- */
  oportunidades: [
    {
      id: "op1", tipo: "necesidad", club: "c1", puesto: "Analista de rendimiento · Primer equipo",
      rol: "Análisis de rendimiento", ciudad: "Madrid", modalidad: "Presencial", duracion: "Hasta final de temporada",
      descripcion: "Incorporación para la segunda vuelta. Informes de rival, seguimiento individual y apoyo al cuerpo técnico.",
      requisitos: ["2 o más temporadas en análisis", "Informes de rival", "Trabajo con cuerpo técnico"],
      confianza_minima: 2, fecha_limite: "2026-12-20", candidaturas: 7,
    },
    {
      id: "op2", tipo: "oferta", club: "c2", puesto: "Scout · Mercado nacional",
      rol: "Scouting", ciudad: "Valencia", modalidad: "Híbrido", duracion: "Tiempo parcial",
      descripcion: "Seguimiento de Tercera Federación y juveniles de la zona de Levante.",
      requisitos: ["Informes de jugador", "Disponibilidad fines de semana"],
      confianza_minima: 1, fecha_limite: "2027-01-10", candidaturas: 12,
    },
    {
      id: "op3", tipo: "beca", club: "c3", puesto: "Beca de analista en prácticas · Cantera",
      rol: "Análisis de rendimiento", ciudad: "Sevilla", modalidad: "Presencial", duracion: "6 meses",
      descripcion: "Programa de formación con tutor en el departamento de análisis.",
      requisitos: ["Estudios en Ciencias del Deporte o similar", "Ganas de aprender"],
      confianza_minima: 0, fecha_limite: "2027-01-15", candidaturas: 21,
    },
    {
      id: "op4", tipo: "necesidad", club: "c5", puesto: "Entrenador/a de porteros · Juvenil A",
      rol: "Entrenador/a", ciudad: "Zaragoza", modalidad: "Presencial", duracion: "Temporada completa",
      descripcion: "Trabajo específico de porteros en el Juvenil A y apoyo a categorías inferiores.",
      requisitos: ["Titulación de entrenador de porteros", "Experiencia en fútbol base"],
      confianza_minima: 1, fecha_limite: "2026-12-30", candidaturas: 3,
    },
    {
      id: "op5", tipo: "oferta", club: "c6", puesto: "Secretario/a técnico/a",
      rol: "Secretaría técnica", ciudad: "Girona", modalidad: "Presencial", duracion: "Indefinido",
      descripcion: "Coordinación del área de scouting y gestión de mercado.",
      requisitos: ["3 o más temporadas en secretaría técnica o scouting", "Red de contactos"],
      confianza_minima: 3, fecha_limite: "2027-01-31", candidaturas: 9,
    },
    {
      id: "op6", tipo: "necesidad", club: "c8", puesto: "Coordinador/a de captación",
      rol: "Coordinación de cantera", ciudad: "Bilbao", modalidad: "Presencial", duracion: "Temporada completa",
      descripcion: "Organizar la red de captación en la comarca y las jornadas de detección.",
      requisitos: ["Experiencia en fútbol base", "Organización de eventos"],
      confianza_minima: 2, fecha_limite: "2027-01-05", candidaturas: 4,
    },
  ],

  /* 6. LA TEMPORADA ---------------------------------------
     Fases: pretemporada (bienvenida), jornada (semanal),
     mercado (solo en ventanas de fichajes).
  -------------------------------------------------------- */
  temporada: {
    nombre: "Temporada 2026/27",
    jornada_actual: 15,
    total_jornadas: 38,
    puntos_previos: 40,   // puntos que el usuario trae de jornadas anteriores
    racha_previa: 3,      // jornadas seguidas completando algún reto antes de esta
    ventanas: [
      { nombre: "Mercado de invierno", inicio: "2027-01-02", fin: "2027-02-02" },
      { nombre: "Mercado de verano", inicio: "2027-07-01", fin: "2027-09-01" },
    ],
    niveles: [
      { nombre: "Cantera", minimo: 0 },
      { nombre: "Promesa", minimo: 100 },
      { nombre: "Titular", minimo: 300 },
      { nombre: "Capitán", minimo: 600 },
      { nombre: "Referente", minimo: 1000 },
    ],
    retos: [
      // Pretemporada: poner el perfil a punto
      { id: "r1", fase: "pretemporada", titulo: "Completa tu ficha", descripcion: "Resumen, 3 competencias e idiomas: lo primero que mira un club.", accion: "completar_ficha", puntos: 50 },
      { id: "r2", fase: "pretemporada", titulo: "Define tu objetivo de carrera", descripcion: "Los retos de cada jornada se adaptan a tu objetivo.", accion: "definir_objetivo", puntos: 30 },
      { id: "r3", fase: "pretemporada", titulo: "Avala tu etapa actual", descripcion: "Pide a alguien de tu club actual que confirme lo que haces ahora.", accion: "pedir_aval", puntos: 80, insignia: "Trayectoria avalada", desbloquea: "rec3" },
      // Jornada: una por semana
      { id: "r4", fase: "jornada", titulo: "Responde una pregunta de tu especialidad", descripcion: "Tu respuesta suma reputación si otros la marcan como útil.", accion: "responder", puntos: 40, desbloquea: "rec1" },
      { id: "r5", fase: "jornada", titulo: "Comparte un análisis o informe", descripcion: "Publica un trabajo tuyo en la Mesa de trabajo.", accion: "publicar_analisis", puntos: 60, desbloquea: "rec2", roles: ["Análisis de rendimiento", "Scouting"] },
      { id: "r6", fase: "jornada", titulo: "Avala a un excompañero", descripcion: "La confianza funciona en las dos direcciones.", accion: "avalar", puntos: 30 },
      { id: "r7", fase: "jornada", titulo: "Marca 3 publicaciones como útiles", descripcion: "Ayuda a que lo mejor llegue a más gente.", accion: "marcar_util", meta: 3, puntos: 15 },
      // Mercado: solo con la ventana abierta
      { id: "r8", fase: "mercado", titulo: "Actívate como disponible", descripcion: "Entra en la Convocatoria que ven los clubes durante el mercado.", accion: "disponible", puntos: 40, insignia: "En el mercado" },
      { id: "r9", fase: "mercado", titulo: "Proponte a una necesidad de club", descripcion: "Postúlate a una necesidad real que encaje con tu perfil.", accion: "proponerse", puntos: 70, desbloquea: "rec4" },
    ],
    // Recursos que se desbloquean con retos
    recursos: [
      { id: "rec1", titulo: "Plantilla de informe de scouting", tipo: "Plantilla" },
      { id: "rec2", titulo: "Plantilla de análisis de rival", tipo: "Plantilla" },
      { id: "rec3", titulo: "Guía de entrevista con dirección deportiva", tipo: "Guía" },
      { id: "rec4", titulo: "Plantilla de planificación de plantilla", tipo: "Plantilla" },
    ],
  },

  /* 7. EXTRAS -------------------------------------------- */
  formacion: [
    { id: "f1", titulo: "Análisis de rival para cuerpos técnicos", horas: 12, modalidad: "Online" },
    { id: "f2", titulo: "Dirección deportiva: planificación de plantilla", horas: 20, modalidad: "Online" },
    { id: "f3", titulo: "Scouting con datos para Federación", horas: 10, modalidad: "Híbrido" },
  ],
  encuentros: [
    { id: "e1", titulo: "El mercado de invierno desde la secretaría técnica", fecha: "2026-12-12", modalidad: "Online", plazas: 150 },
    { id: "e2", titulo: "Desayuno de directores deportivos · Madrid", fecha: "2027-01-20", modalidad: "Presencial", plazas: 30 },
  ],
};
