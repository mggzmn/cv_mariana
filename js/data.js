// js/data.js
// Single source of truth for all CV content.
// ES2024 module — no legacy patterns.
//
// VERSION: 2.1.0  (bump triggers localStorage cache invalidation in storage.js)
// Source: CV_Mariana_Guzman_2026-v2.pdf

export const CV_DATA = {
  meta: {
    lang: "es",
    theme: "auto",
    textSize: "normal",
    version: "2.1.0",   // increment this to invalidate stale localStorage
    lastSaved: null,
  },

  // ── Header & Contact ───────────────────────────────────────────────────────
  header: {
    name: "Mariana G. Guzmán García",
    titleEs: "Learning Technology Specialist | Digital Learning Developer | Accessibility Specialist",
    titleEn: "Learning Technology Specialist | Digital Learning Developer | Accessibility Specialist",
    location: "Oaxaca de Juárez, México",
    availabilityEs: "Disponible para proyectos",
    availabilityEn: "Available for projects",
    email: "mggzmn91@gmail.com",
    linkedin: "https://www.linkedin.com/in/mariana-guzman-mggzmn",
    github: "https://mggzmn.github.io/cv_mariana/",
    merian: "https://meriansco.mggzmn91.workers.dev/showcase",
  },

  // ── Professional Summary ───────────────────────────────────────────────────
  // Accurately reflects: custom SCO development with Vanilla JS/HTML5/CSS3,
  // SCO-to-LMS communication via SCORM 1.2/2004 API (not LMS admin/creation),
  // WCAG 2.1 / Section 508 / ADA, and technical team leadership.
  summary: {
    es: "Ingeniera en Sistemas con Maestría en Tecnología Educativa y Competencias Digitales, especializada en el desarrollo de experiencias de aprendizaje digitales accesibles e interactivas (LXD) mediante tecnologías web nativas (Vanilla JavaScript, HTML5, CSS3). Experiencia sólida en la creación de paquetes educativos (SCOs) a medida, resolución de incidencias de comunicación e interoperabilidad con plataformas LMS (SCORM 1.2/2004) y cumplimiento de estándares internacionales de accesibilidad (WCAG 2.1, Section 508, ADA). Trayectoria liderando equipos técnicos y traduciendo objetivos pedagógicos en recursos digitales escalables, responsivos y centrados en el usuario.",
    en: "Systems Engineer with a Master's degree in Educational Technology and Digital Competencies, specialized in building accessible and interactive digital learning experiences (LXD) using native web technologies (Vanilla JavaScript, HTML5, CSS3). Solid background in custom-built SCO development, diagnosing and resolving SCO-to-LMS communication issues via the SCORM 1.2/2004 API, and meeting international accessibility standards (WCAG 2.1, Section 508, ADA). Proven track record leading technical teams and translating pedagogical goals into scalable, responsive, user-centered digital resources.",
  },

  // ── Professional Experience ────────────────────────────────────────────────
  experience: [
    {
      id: "e1a2b3c4-0001-4000-a000-000000000001",
      role: {
        es: "Learning Technology Specialist",
        en: "Learning Technology Specialist",
      },
      org: "Independiente / Freelance",
      orgEn: "Independent / Freelance",
      period: { start: "2026-02-01", end: null },
      bullets: [
        {
          es: "Diseño y desarrollo de experiencias de aprendizaje digitales a medida, simulaciones ramificadas y contenidos interactivos aplicando el método EXD, principios de UX y analítica del aprendizaje.",
          en: "Design and development of custom digital learning experiences, branching simulations, and interactive content applying the EXD method, UX principles, and learning analytics.",
        },
        {
          es: "Evolución y mantenimiento de portafolio técnico abierto (Merian Framework Demo) e integración de estándares internacionales de accesibilidad digital (WCAG 2.1 AA) para entornos educativos inclusivos y multidispositivo.",
          en: "Ongoing development and maintenance of open technical portfolio (Merian Framework Demo) and integration of international digital accessibility standards (WCAG 2.1 AA) for inclusive, multi-device learning environments.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0002-4000-a000-000000000002",
      role: { es: "Engineering Lead", en: "Engineering Lead" },
      org: "Mexico Development Center",
      orgEn: "Mexico Development Center",
      period: { start: "2023-11-01", end: "2026-02-01" },
      bullets: [
        {
          es: "Liderazgo técnico, formación y mentoría de equipos de desarrollo de contenido e-learning, participando activamente en procesos de reclutamiento, entrevistas técnicas y desarrollo profesional hasta el cierre de operaciones de la empresa.",
          en: "Technical leadership, training, and mentoring of e-learning content development teams, actively involved in recruiting, technical interviews, and professional development through the company's closure.",
        },
        {
          es: "Arquitectura y desarrollo desde cero del motor híbrido de presentación Merian Framework en Vanilla JavaScript (ES6+), HTML5 y CSS3 bajo Clean Architecture y SOLID, estandarizando la producción de paquetes SCO sin herramientas de autoría tradicionales.",
          en: "Architected and built the Merian Framework hybrid presentation engine from scratch using Vanilla JavaScript (ES6+), HTML5, and CSS3 under Clean Architecture and SOLID principles, standardizing SCO production without traditional authoring tools.",
        },
        {
          es: "Diagnóstico y resolución de incidencias de comunicación (API SCORM 1.2/2004, seguimiento de progreso, calificaciones y estados) entre los paquetes SCO y el LMS, asegurando compatibilidad multinavegador y cumplimiento de WCAG 2.1 y Section 508.",
          en: "Diagnosed and resolved SCO-to-LMS communication failures (SCORM 1.2/2004 API, progress tracking, grades, and completion states), ensuring cross-browser compatibility and compliance with WCAG 2.1 and Section 508.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0003-4000-a000-000000000003",
      role: { es: "Full Stack Web Developer", en: "Full Stack Web Developer" },
      org: "Mexico Development Center",
      orgEn: "Mexico Development Center",
      period: { start: "2021-02-01", end: "2023-11-01" },
      bullets: [
        {
          es: "Relevo técnico, ingeniería inversa, depuración y estabilización de un catálogo heredado de recursos educativos interactivos (SCOs) desarrollados a medida tras la salida del programador anterior y sin documentación previa, asegurando su correcta comunicación con el LMS.",
          en: "Took over, reverse-engineered, debugged, and stabilized a legacy catalog of custom interactive learning resources (SCOs) with no prior documentation following the previous developer's departure, restoring proper SCO-to-LMS communication.",
        },
        {
          es: "Desarrollo de nuevas interfaces responsivas para cursos interactivos y módulos en PHP para la gestión de licencias y control de acceso, integrando estándares SCORM y Adobe Captivate.",
          en: "Developed new responsive interfaces for interactive courses and PHP modules for license management and access control, integrating SCORM standards and Adobe Captivate.",
        },
        {
          es: "Ejecución de auditorías y remediación técnica de accesibilidad digital bajo requisitos de Section 508 y compatibilidad multidispositivo.",
          en: "Conducted digital accessibility audits and technical remediation under Section 508 requirements and multi-device compatibility standards.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0004-4000-a000-000000000004",
      role: {
        es: "Freelance Educational Technology Specialist",
        en: "Freelance Educational Technology Specialist",
      },
      org: "Consultoría Independiente",
      orgEn: "Independent Consulting",
      period: { start: "2020-12-01", end: "2021-02-01" },
      bullets: [
        {
          es: "Consultoría en educación digital para la transición de procesos de enseñanza a entornos virtuales, diseñando secuencias didácticas y planes de trabajo accesibles centrados en el estudiante.",
          en: "Digital education consulting for the transition of in-person teaching processes to virtual environments, designing instructional sequences and accessible, student-centered learning plans.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0005-4000-a000-000000000005",
      role: {
        es: "Web Programmer (Laravel & Vue.js)",
        en: "Web Programmer (Laravel & Vue.js)",
      },
      org: "Ideas Eficientes DC SA de CV (Guadalajara)",
      orgEn: "Ideas Eficientes DC SA de CV (Guadalajara)",
      period: { start: "2019-11-01", end: "2020-04-01" },
      bullets: [
        {
          es: "Desarrollo Full Stack (Laravel, Vue.js) de un sistema de gestión de inventario para la industria textil, optimizando el seguimiento desde el corte hasta el producto terminado mediante interfaces responsivas.",
          en: "Full Stack development (Laravel, Vue.js) of an inventory management system for the textile industry, optimizing end-to-end tracking from cutting to finished product through responsive interfaces.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0006-4000-a000-000000000006",
      role: {
        es: "Honorary Web Developer & Educational Content Designer",
        en: "Honorary Web Developer & Educational Content Designer",
      },
      org: "Coord. Gral. de Inclusión Educativa e Innovación (CDMX)",
      orgEn: "General Coordination of Educational Inclusion and Innovation (Mexico City)",
      period: { start: "2019-01-01", end: "2019-10-01" },
      bullets: [
        {
          es: "Desarrollo de un sistema interno en PHP y MySQL para la gestión operativa de la organización.",
          en: "Built an internal PHP and MySQL system for the organization's operational management.",
        },
        {
          es: "Diseño de secuencias didácticas, elaboración de documentación técnica accesible e impartición de talleres prácticos para una escuela de programación.",
          en: "Designed instructional sequences, produced accessible technical documentation, and delivered hands-on workshops for a programming school.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0007-4000-a000-000000000007",
      role: { es: "Auxiliar de Informática", en: "IT Assistant" },
      org: "Secretaría de la Defensa Nacional (SEDENA — Oaxaca)",
      orgEn: "Secretariat of National Defense (SEDENA — Oaxaca)",
      period: { start: "2017-09-01", end: "2018-07-01" },
      bullets: [
        {
          es: "Gestión de bases de datos, mantenimiento de sistemas y consolidación de grandes volúmenes de información del personal estatal mediante reportes estadísticos en Excel.",
          en: "Database management, system maintenance, and consolidation of large volumes of state personnel records through statistical Excel reporting.",
        },
      ],
    },
  ],

  // ── Featured Project ───────────────────────────────────────────────────────
  projects: [
    {
      id: "p1a2b3c4-0001-4000-a000-000000000001",
      title: "Merian Framework",
      subtitleEs: "Framework empresarial HTML5 y motor híbrido de presentación e-Learning — concebido y desarrollado durante mi gestión como Engineering Lead en Mexico Development Center y mantenido actualmente como demostración técnica abierta.",
      subtitleEn: "Enterprise HTML5 framework and hybrid e-Learning presentation engine — originally conceived and built during my tenure as Engineering Lead at Mexico Development Center, now maintained as an open technical portfolio demo.",
      url: "https://meriansco.mggzmn91.workers.dev/showcase",
      stack: [
        "Vanilla JS (ES6+ Modular)",
        "Clean Architecture & SOLID",
        "HTML5",
        "CSS3",
        "IntersectionObserver & ResizeObserver",
        "SCORM 1.2 / 2004",
        "WebVTT",
        "WCAG 2.1 AA",
      ],
      tabs: [
        {
          id: "tab-arch",
          labelEs: "Arquitectura híbrida",
          labelEn: "Hybrid architecture",
          titleEs: "Dos paradigmas de presentación",
          titleEn: "Two presentation paradigms",
          bodyEs: "Ecosistema e-learning sin dependencias externas capaz de renderizar cursos bajo dos paradigmas híbridos:",
          bodyEn: "Zero-dependency e-learning ecosystem capable of rendering courses under two hybrid paradigms:",
          itemsEs: [
            "<strong>Diapositivas secuenciales:</strong> navegación lineal paso a paso, estilo PowerPoint.",
            "<strong>Sitio web navegable:</strong> recorrido por secciones con scroll dinámico y sincronización de visibilidad en tiempo real.",
          ],
          itemsEn: [
            "<strong>Sequential slides:</strong> linear, step-by-step navigation, PowerPoint-style.",
            "<strong>Navigable website:</strong> section-by-section browsing with dynamic scroll and real-time visibility synchronization.",
          ],
        },
        {
          id: "tab-sys",
          labelEs: "Subsistemas modulares",
          labelEn: "Modular subsystems",
          titleEs: "Más de 10 subsistemas bajo Clean Architecture y SOLID",
          titleEn: "10+ subsystems under Clean Architecture and SOLID",
          bodyEs: "Módulos desacoplados y especializados que garantizan mantenibilidad y escalabilidad:",
          bodyEn: "Decoupled, single-responsibility modules ensuring maintainability and scalability:",
          itemsEs: [
            "<strong>Motor de visibilidad:</strong> IntersectionObserver y ResizeObserver.",
            "<strong>Tabla de contenidos:</strong> sincronizada en tiempo real con la sección visible.",
            "<strong>Glosario interactivo:</strong> términos enlazados dentro del contenido.",
            "<strong>Quiz Engine:</strong> motor de evaluaciones con patrón Strategy.",
            "<strong>ConsoleNav:</strong> consola de depuración para QA.",
            "<strong>Audio / Modal Coordinator:</strong> orquestación centralizada de audio y modales.",
          ],
          itemsEn: [
            "<strong>Visibility engine:</strong> IntersectionObserver and ResizeObserver APIs.",
            "<strong>Table of contents:</strong> synchronized in real time with the active section.",
            "<strong>Interactive glossary:</strong> inline linked terms within course content.",
            "<strong>Quiz Engine:</strong> assessment engine built on the Strategy design pattern.",
            "<strong>ConsoleNav:</strong> QA debugging console for content validation.",
            "<strong>Audio / Modal Coordinator:</strong> centralized audio and modal orchestration.",
          ],
        },
        {
          id: "tab-scorm",
          labelEs: "Multimedia y SCORM",
          labelEn: "Multimedia & SCORM",
          titleEs: "Orquestación multimedia, accesibilidad y SCORM",
          titleEn: "Multimedia, accessibility and SCORM orchestration",
          bodyEs: null,
          bodyEn: null,
          itemsEs: [
            "Coordinación centralizada de audio y modales sin solapamiento de pistas.",
            "Subtítulos WebVTT (.vtt) integrados para accesibilidad.",
            "Pausa automática al cambiar de pestaña para reducir la carga cognitiva.",
            "Interoperabilidad dual SCORM 1.2 / 2004 con el LMS.",
            "Base de conocimiento técnico de 46 documentos.",
          ],
          itemsEn: [
            "Centralized audio and modal coordination preventing simultaneous track overlap.",
            "Integrated WebVTT (.vtt) subtitles for accessibility.",
            "Automatic pause on browser tab switch to reduce cognitive load.",
            "Dual SCORM 1.2 / 2004 interoperability with the LMS.",
            "Technical knowledge base spanning 46 documents.",
          ],
        },
      ],
    },
  ],

  // ── Core Competencies ──────────────────────────────────────────────────────
  skills: [
    {
      id: "s1-edu",
      icon: "🎓",
      titleEs: "Tecnología educativa",
      titleEn: "Educational technology",
      bodyEs: "Desarrollo de paquetes SCO a medida, interoperabilidad SCORM 1.2/2004 (API & tracking), diseño instruccional, método EXD, gamificación (Gameful Learning) y analítica del aprendizaje.",
      bodyEn: "Custom SCO development, SCORM 1.2/2004 API interoperability and tracking, instructional design, EXD method, gamification (Gameful Learning), and learning analytics.",
    },
    {
      id: "s2-a11y",
      icon: "♿",
      titleEs: "Accesibilidad, UX e IA",
      titleEn: "Accessibility, UX and AI",
      bodyEs: "Estándares WCAG 2.1 AA, Section 508, ADA, diseño inclusivo, diseño centrado en el usuario (UX), creación multimedia accesible y principios de IA responsable.",
      bodyEn: "WCAG 2.1 AA, Section 508, ADA standards, inclusive and user-centered design (UX), accessible multimedia production, and responsible AI principles.",
    },
    {
      id: "s3-dev",
      icon: "⚙️",
      titleEs: "Desarrollo web",
      titleEn: "Web development",
      bodyEs: "JavaScript (ES6+ / Vanilla JS), Clean Architecture & SOLID, Observer APIs, HTML5, CSS3, PHP, Laravel, Vue.js, MySQL y desarrollo de recursos interactivos (SCOs).",
      bodyEn: "JavaScript (ES6+ / Vanilla JS), Clean Architecture & SOLID, Observer APIs, HTML5, CSS3, PHP, Laravel, Vue.js, MySQL, and interactive resource (SCO) development.",
    },
    {
      id: "s4-lead",
      icon: "🤝",
      titleEs: "Liderazgo y gestión",
      titleEn: "Leadership and management",
      bodyEs: "Liderazgo de equipos de ingeniería, metodologías ágiles, reclutamiento técnico, mentoría, documentación técnica y gestión de presupuestos.",
      bodyEn: "Engineering team leadership, agile methodologies, technical recruiting, mentoring, technical documentation, and budget management.",
    },
  ],

  // ── Academic Background ────────────────────────────────────────────────────
  education: [
    {
      id: "d1-msc",
      degreeEs: "Maestría en Tecnología Educativa y Competencias Digitales",
      degreeEn: "Master's in Educational Technology and Digital Competencies",
      institution: "UNIR México",
      years: "2019 – 2020",
    },
    {
      id: "d2-neuro",
      degreeEs: "Diplomatura en Neurotecnología Educativa e Innovación",
      degreeEn: "Diploma in Educational Neurotechnology and Innovation",
      institution: "UNIR México",
      years: "2020",
    },
    {
      id: "d3-digital",
      degreeEs: "Diplomatura en Fundamentos de la Comunidad Educativa Digital",
      degreeEn: "Diploma in Foundations of the Digital Educational Community",
      institution: "UNIR México",
      years: "2019 – 2020",
    },
    {
      id: "d4-recursos",
      degreeEs: "Diplomatura en Recursos Digitales para el Aula",
      degreeEn: "Diploma in Digital Resources for the Classroom",
      institution: "UNIR México",
      years: "2019",
    },
    {
      id: "d5-marketing",
      degreeEs: "Diploma en Marketing, Publicidad y Social Media",
      degreeEn: "Diploma in Marketing, Advertising and Social Media",
      institution: "ENEB",
      years: "2018 – 2019",
    },
    {
      id: "d6-eng",
      degreeEs: "Ingeniería en Sistemas Computacionales",
      degreeEn: "B.Eng. in Computer Systems Engineering",
      institution: "Especialidad en Desarrollo Web",
      years: "",
    },
  ],

  // ── Licenses & Certifications ──────────────────────────────────────────────
  // Category "lxd": Diseño Instruccional, LXD y Accesibilidad
  // Category "dev": Desarrollo Web, Inteligencia Artificial y Gestión
  certifications: [
    { id: "c-01", title: "Google UX Design Professional Certificate (v.3)",                                   issuer: "Coursera",                                    year: "2026", category: "lxd" },
    { id: "c-02", title: "Learning Experience Design: Orientation to the Profession",                         issuer: "University of Michigan",                       year: "2026", category: "lxd" },
    { id: "c-03", title: "Create Video, Audio and Infographics for Online Learning",                          issuer: "Macquarie University",                        year: "2026", category: "lxd" },
    { id: "c-04", title: "An Introduction to Accessibility and Inclusive Design",                             issuer: "University of Illinois Urbana-Champaign",     year: "2026", category: "lxd" },
    { id: "c-05", title: "Instructional Design Foundations and Applications",                                 issuer: "University of Illinois Urbana-Champaign",     year: "2026", category: "lxd" },
    { id: "c-06", title: "Diseño Instruccional para el Aprendizaje Activo",                                   issuer: "Tecnológico de Monterrey",                    year: "2026", category: "lxd" },
    { id: "c-07", title: "Modelos de Diseño Instruccional para Ambientes Digitales",                          issuer: "Tecnológico de Monterrey",                    year: "2026", category: "lxd" },
    { id: "c-08", title: "GL101x: Leading Change — Go Beyond Gamification with Gameful Learning",             issuer: "University of Michigan",                       year: "2026", category: "lxd" },
    { id: "c-09", title: "Mejores Prácticas en la Enseñanza Online y el Nuevo Rol del Educador",              issuer: "IE Foundation",                               year: "2020", category: "lxd" },
    { id: "c-10", title: "Responsible AI: Applying AI Principles with Google Cloud",                          issuer: "Google Cloud",                                year: "2026", category: "dev" },
    { id: "c-11", title: "Gestión de Proyectos con Metodologías Ágiles",                                      issuer: "Fundación Telefónica",                        year: "2021", category: "dev" },
    { id: "c-12", title: "Conviértete en Desarrollador Web Full-Stack",                                       issuer: "LinkedIn Learning",                           year: "2020", category: "dev" },
    { id: "c-13", title: "JavaScript Algorithms and Data Structures",                                         issuer: "freeCodeCamp",                                year: "2020", category: "dev" },
    { id: "c-14", title: "Responsive Web Design",                                                             issuer: "freeCodeCamp",                                year: "2020", category: "dev" },
    { id: "c-15", title: "Fundamentos de Marketing Digital",                                                  issuer: "Google España",                               year: "2017", category: "dev" },
  ],

  // ── Languages ──────────────────────────────────────────────────────────────
  languages: [
    { lang: "Español", level: "Nativo",              levelEn: "Native",                     proficiency: 100 },
    { lang: "English",  level: "Professional Working", levelEn: "Professional Working",      proficiency: 75  },
  ],
};
