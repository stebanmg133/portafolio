/* ============================================================================
   CONTENIDO DEL PORTAFOLIO
   ----------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar todo el sitio.
   Todo lo que está entre comillas es texto que puedes reemplazar.
   Los comentarios con "EJEMPLO" indican contenido de muestra: cámbialo.
   Guarda el archivo y recarga el navegador para ver los cambios.
   ========================================================================== */

window.PORTAFOLIO = {

  /* ------------------------------------------------------------------------
     1. PERFIL  →  lo que aparece arriba y en el pie de página
     ---------------------------------------------------------------------- */
  perfil: {
    nombre: "Steban",
    apellido: "Muñoz Gallego",                       // Tu(s) apellido(s). Puedes dejarlo vacío.
    iniciales: "S",                     // Monograma de la barra de navegación.
    rol: "Desarrollador Web & Robótica",
    disponibilidad: "Disponible para nuevos proyectos",
    estadoCorto: "Abierto a oportunidades",   // Etiqueta flotante sobre tu foto.
    frase: "Diseño y construyo interfaces y sistemas que se sienten rápidos, claros y bien hechos.",

    foto: "assets/img/perfil.jpg",      // Tu foto (ideal: vertical, 4:5).
    ubicacion: "Antioquia, Colombia",
    email: "Stebanmg133@gmail.com",        // ← CAMBIA por tu correo real.
    telefono: "3195478732",                       // Opcional. Ej: "+56 9 1234 5678".
    cv: "",                             // Opcional. Ej: "assets/cv.pdf" → aparece el botón "Descargar CV".

    // Redes sociales. Iconos disponibles: github, linkedin, instagram, x, youtube, globo, correo.
    redes: [
      { nombre: "GitHub",   icono: "github",   url: "https://github.com/stebanmg133" },
      { nombre: "Instagram",icono: "instagram",url: "https://www.instagram.com/steban_m_g/" }
    ],

    // Cifras destacadas del hero. EJEMPLO: ajústalas a tu realidad.
    stats: [
      { valor: "2+",  etiqueta: "Años creando" },
      { valor: "1",   etiqueta: "Media Tecnica en Electricidad" }
    ]
  },

  /* ------------------------------------------------------------------------
     2. MARQUESINA  →  cinta de palabras que se desplaza bajo el hero
     ---------------------------------------------------------------------- */
  marquesina: [
    "Desarrollo Web", "Robótica", "Automatización", "Diseño de Interfaces",
    "IoT", "Backend", "Prototipado", "Linux"
  ],

  /* ------------------------------------------------------------------------
     3. SOBRE MÍ
     ---------------------------------------------------------------------- */
  sobreMi: {
    // Cada elemento del arreglo es un párrafo.
    parrafos: [
      "Soy Steban, desarrollador enfocado en la intersección entre el diseño web y la electrónica. Me gusta tomar una idea difusa y convertirla en algo que se pueda usar, medir y mejorar.",
      "Vengo del mundo de la robótica y los sistemas embebidos, así que cuando construyo software pienso en el hardware, en el rendimiento y en las personas que van a estar al otro lado de la pantalla.",
      "Actualmente trabajo en proyectos freelance de desarrollo web y sigo explorando automatización, IoT y diseño de interfaces."
    ],

    // Ficha rápida que aparece al lado del texto.
    datos: [
      { etiqueta: "Ubicación",      valor: "Antioquia, Colombia" },
      { etiqueta: "Idiomas",        valor: "Español (nativo) · Inglés (B2)" },
      { etiqueta: "Disponibilidad", valor: "Freelance · Jornada completa" },
      { etiqueta: "Enfoque",        valor: "Frontend · Backend · Robótica" }
    ]
  },

  /* ------------------------------------------------------------------------
     4. SERVICIOS  →  en qué puedes ayudar
     Iconos: codigo, terminal, cpu, capas, brillos, maletin, globo.
     ---------------------------------------------------------------------- */
  servicios: [
    {
      icono: "codigo",
      titulo: "Desarrollo web",
      descripcion: "Sitios y aplicaciones rápidas, accesibles y responsive, desde el diseño hasta el despliegue."
    },
    {
      icono: "terminal",
      titulo: "Automatización",
      descripcion: "Scripts y herramientas que eliminan tareas repetitivas y conectan servicios entre sí."
    },
    {
      icono: "cpu",
      titulo: "Robótica & IoT",
      descripcion: "Prototipos con sensores, microcontroladores y paneles para monitorear datos en tiempo real."
    },
    {
      icono: "capas",
      titulo: "Diseño de interfaces",
      descripcion: "Sistemas visuales coherentes, con atención al detalle, la tipografía y el movimiento."
    }
  ],

  /* ------------------------------------------------------------------------
     5. PROYECTOS
     - destacado: true  → ocupa el ancho completo (usa solo uno).
     - portada: cualquier gradiente CSS válido (se usa si no hay imagen).
     - imagen: opcional, ruta a una captura del proyecto (ej: assets/img/proyecto.jpg).
     - sigla: texto grande decorativo sobre la portada.
     - enlaces: demo y repo pueden quedar vacíos ("") y no se muestran.
     ---------------------------------------------------------------------- */
  proyectos: [
    {
      titulo: "NOVA Robotics",
      categoria: "Sitio web · 2025",
      descripcion: "Landing page para la venta de brazos robóticos de precisión. Sistema visual glassmorphism inspirado en iOS, con carrito, filtros y demo cinemática.",
      portada: "linear-gradient(135deg, #0d2a1c 0%, #17452c 45%, #c9f75a 130%)",
      sigla: "NR",
      tags: ["Vite", "Tailwind CSS", "UI/UX"],
      imagen: "",
      enlaces: {
        demo: "#",
        repo: "https://github.com/tu-usuario"
      },
      destacado: true
    },
    {
      titulo: "NVIDIA Hub",
      categoria: "Aplicación web · 2025",
      descripcion: "Panel para consultar y administrar información de tarjetas gráficas mediante una API REST construida con Spring Boot.",
      portada: "linear-gradient(135deg, #10210f 0%, #1f3d12 50%, #7ddb3f 130%)",
      sigla: "NH",
      tags: ["Java", "Spring Boot", "REST"],
      imagen: "",
      enlaces: { demo: "", repo: "https://github.com/tu-usuario" }
    },
    {
      titulo: "Estación meteorológica IoT",
      categoria: "Hardware · 2024",
      descripcion: "Prototipo con Arduino que mide temperatura, humedad y presión, y envía los datos a un panel web en vivo.",
      portada: "linear-gradient(135deg, #0b1e26 0%, #12414f 50%, #6fe3c1 130%)",
      sigla: "EM",
      tags: ["Arduino", "C++", "Sensores"],
      imagen: "",
      enlaces: { demo: "", repo: "" }
    },
    {
      titulo: "Portafolio personal",
      categoria: "Sitio web · 2026",
      descripcion: "Este mismo portafolio: una sola página, sin frameworks, con tema claro/oscuro y contenido editable desde un archivo.",
      portada: "linear-gradient(135deg, #1c1a0c 0%, #3a3512 50%, #f5e663 130%)",
      sigla: "EP",
      tags: ["HTML", "CSS", "JavaScript"],
      imagen: "",
      enlaces: { demo: "#", repo: "" }
    }
  ],

  /* ------------------------------------------------------------------------
     6. EXPERIENCIA  →  línea de tiempo
     ---------------------------------------------------------------------- */
  experiencia: [
    {
      puesto: "Desarrollador web freelance",
      empresa: "Independiente",
      periodo: "2024 — Actualidad",
      ubicacion: "Remoto",
      descripcion: "Diseño y desarrollo de sitios y aplicaciones para clientes pequeños y medianos.",
      logros: [
        "Construí landings y paneles a medida con HTML, CSS, JavaScript y Java.",
        "Reduje tiempos de carga optimizando imágenes y recursos estáticos.",
        "Mantuve comunicación directa con cada cliente, del brief a la entrega."
      ]
    },
    {
      puesto: "Proyectos de robótica y electrónica",
      empresa: "Universidad / Laboratorio",
      periodo: "2023 — 2024",
      ubicacion: "Santiago, Chile",
      descripcion: "Desarrollo de prototipos con microcontroladores, sensores y sistemas de control.",
      logros: [
        "Programé firmware para Arduino y módulos de comunicación inalámbrica.",
        "Integré lectura de sensores con paneles de visualización en tiempo real.",
        "Documenté cada prototipo para que otros equipos pudieran replicarlo."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     7. HABILIDADES
     - nivel: número de 0 a 100 (opcional). Si lo quitas, solo se muestra el nombre.
     ---------------------------------------------------------------------- */
  habilidades: [
    {
      grupo: "Frontend",
      items: [
        { nombre: "HTML / CSS", nivel: 30 },
        { nombre: "JavaScript",  nivel: 60 },
        { nombre: "React",       nivel: 75 },
        { nombre: "Tailwind",    nivel: 20 }
      ]
    },
    {
      grupo: "Backend",
      items: [
        { nombre: "Java / Spring", nivel: 70 },
        { nombre: "Node.js",       nivel: 0 },
        { nombre: "Python",        nivel: 20 },
        { nombre: "SQL",           nivel: 20 }
      ]
    },
    {
      grupo: "Herramientas",
      items: [
        { nombre: "Git",     nivel: 50 },
        { nombre: "Linux",   nivel: 20 },
        { nombre: "Arduino", nivel: 50 },
        { nombre: "Figma",   nivel: 0 }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     8. EDUCACIÓN
     ---------------------------------------------------------------------- */
  educacion: [
    {
      titulo: "Robotica",
      institucion: "Spixers",
      periodo: "2024-2026",
      descripcion: "formacion en creacion de robots y prototipado en proyectos avanzados en la industria."
    },
    {
      titulo: "Bachillerato / Media Tecnica - Electricidad",
      institucion: "IETI JORGE ELIECER GAITAN",
      periodo: "2015-2026",
      descripcion: "formacion en el colegio y media tecnica en electronica, instalaciones y arreglos electricos."
    }
  ],

  /* ------------------------------------------------------------------------
     9. CERTIFICACIONES
     ---------------------------------------------------------------------- */
  certificaciones: [

    {
      titulo: "Fundamentos de Robótica",
      emisor: "spixers",
      anio: "2026",
      url: ""
    },
    {
      titulo: "Java & Spring Boot - en proceso",
      emisor: "UCO",
      anio: "2024",
      url: ""
    }
  ],

  /* ------------------------------------------------------------------------
     11. CONTACTO
     - endpoint: si usas Formspree (https://formspree.io) u otro servicio,
       pega aquí la URL. Si lo dejas vacío, el formulario abre tu correo.
     ---------------------------------------------------------------------- */
  contacto: {
    titulo: "¿Construimos algo juntos?",
    texto: "Tengo disponibilidad para proyectos freelance, colaboraciones y oportunidades de tiempo completo. Escríbeme y te respondo en menos de 24 horas.",
    endpoint: "",
    nota: "Este formulario abre tu aplicación de correo con el mensaje listo para enviar."
  }
};
