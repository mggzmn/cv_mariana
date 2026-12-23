// js/data.js
// Single source of truth for all CV content.
// ES2024 module — no legacy patterns.

export const CV_DATA = {
  meta: {
    lang: "es",
    theme: "auto",
    textSize: "normal",
    lastSaved: null,
  },

  header: {
    name: "Mariana G. Guzmán García",
    titleEs: "Learning Technology & Accessibility Specialist",
    titleEn: "Learning Technology & Accessibility Specialist",
    location: "Oaxaca de Juárez, México",
    availabilityEs: "Disponible para proyectos",
    availabilityEn: "Available for projects",
    email: "mggzmn91@gmail.com",
    linkedin: "https://www.linkedin.com/in/mariana-guzman-mggzmn",
    github: "https://mggzmn.github.io/cv_mariana/",
  },

  summary: {
    es: "Ingeniera en Sistemas con Maestría en Tecnología Educativa y Competencias Digitales, especializada en el diseño y arquitectura de ecosistemas de aprendizaje digitales accesibles e interactivos (LXD). Experiencia sólida combinando desarrollo web Full Stack, gestión de plataformas LMS y estándares de e-learning (SCORM 1.2/2004) con normativas internacionales de accesibilidad (WCAG, Section 508, ADA) y principios UX. Trayectoria comprobada liderando equipos de ingeniería, optimizando la usabilidad de contenidos educativos y transformando necesidades pedagógicas en soluciones tecnológicas escalables.",
    en: "Systems Engineer with a Master's degree in Educational Technology and Digital Competencies, specialized in the design and architecture of accessible, interactive digital learning ecosystems (LXD). Solid experience combining Full Stack web development, LMS platform management and e-learning standards (SCORM 1.2/2004) with international accessibility regulations (WCAG, Section 508, ADA) and UX principles. Proven track record leading engineering teams, optimizing the usability of educational content and turning pedagogical needs into scalable technological solutions.",
  },

  experience: [
    {
      id: "e1a2b3c4-0001-4000-a000-000000000001",
      role: {
        es: "Learning Technology Specialist",
        en: "Learning Technology Specialist",
      },
      org: "Independiente / Freelance",
      period: { start: "2026-02-01", end: null },
      bullets: [
        {
          es: "Diseño y arquitectura de experiencias de aprendizaje digitales, motores híbridos de presentación (Merian Framework), simulaciones ramificadas y contenidos aplicando el método EXD, principios de UX y analítica del aprendizaje.",
          en: "Design and architecture of digital learning experiences, hybrid presentation engines (Merian Framework), branching simulations and content applying the EXD method, UX principles and learning analytics.",
        },
        {
          es: "Integración de estrategias pedagógicas con estándares internacionales de accesibilidad digital (WCAG 2.1 AA) para garantizar entornos educativos inclusivos y multidispositivo.",
          en: "Integration of pedagogical strategies with international digital accessibility standards (WCAG 2.1 AA) to guarantee inclusive, multi-device educational environments.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0002-4000-a000-000000000002",
      role: { es: "Engineering Lead", en: "Engineering Lead" },
      org: "Mexico Development Center",
      period: { start: "2023-11-01", end: "2026-02-01" },
      bullets: [
        {
          es: "Liderazgo, formación y mentoría de equipos técnicos, participando activamente en procesos de reclutamiento, entrevistas, selección y desarrollo profesional.",
          en: "Leadership, training and mentoring of technical teams, actively participating in recruiting, interviewing, selection and professional development processes.",
        },
        {
          es: "Análisis técnico y resolución de incidencias en plataformas LMS para optimizar su rendimiento, usabilidad y experiencia de usuario.",
          en: "Technical analysis and incident resolution on LMS platforms to optimize performance, usability and user experience.",
        },
        {
          es: "Desarrollo de experiencias de aprendizaje interactivas y responsivas (JavaScript, HTML, CSS), asegurando la compatibilidad entre navegadores y el cumplimiento de criterios WCAG y Section 508.",
          en: "Development of interactive, responsive learning experiences (JavaScript, HTML, CSS), ensuring cross-browser compatibility and compliance with WCAG and Section 508 criteria.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0003-4000-a000-000000000003",
      role: { es: "Full Stack Web Developer", en: "Full Stack Web Developer" },
      org: "Mexico Development Center",
      period: { start: "2021-02-01", end: "2023-11-01" },
      bullets: [
        {
          es: "Asunción del soporte, mantenimiento técnico y estabilización de una plataforma LMS de terceros y sus recursos educativos interactivos (SCOs) ante la ausencia de documentación previa.",
          en: "Took over support, technical maintenance and stabilization of a third-party LMS platform and its interactive learning resources (SCOs) in the absence of prior documentation.",
        },
        {
          es: "Desarrollo de interfaces responsivas y funcionalidades en PHP para la gestión de licencias de cursos, integrando estándares SCORM y Adobe Captivate.",
          en: "Development of responsive interfaces and PHP features for course license management, integrating SCORM standards and Adobe Captivate.",
        },
        {
          es: "Ejecución de auditorías y mejoras de accesibilidad digital bajo requisitos de Section 508 y compatibilidad multidispositivo.",
          en: "Execution of digital accessibility audits and improvements under Section 508 requirements and multi-device compatibility.",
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
      period: { start: "2020-12-01", end: "2021-02-01" },
      bullets: [
        {
          es: "Consultoría en educación digital para la transición de procesos de enseñanza a entornos virtuales, diseñando secuencias didácticas y planes de trabajo accesibles centrados en el estudiante.",
          en: "Digital education consulting for the transition of teaching processes to virtual environments, designing instructional sequences and accessible, student-centered work plans.",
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
      period: { start: "2019-11-01", end: "2020-04-01" },
      bullets: [
        {
          es: "Desarrollo Full Stack (Laravel, Vue.js) de un sistema de gestión de inventario para la industria textil, optimizando el seguimiento desde el corte hasta el producto terminado mediante interfaces responsivas.",
          en: "Full Stack development (Laravel, Vue.js) of an inventory management system for the textile industry, optimizing tracking from cutting to finished product through responsive interfaces.",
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
      period: { start: "2019-01-01", end: "2019-10-01" },
      bullets: [
        {
          es: "Desarrollo de un sistema interno en PHP y MySQL para la gestión operativa de la organización.",
          en: "Development of an internal PHP and MySQL system for the organization's operational management.",
        },
        {
          es: "Diseño de secuencias didácticas, elaboración de documentación técnica accesible e impartición de talleres prácticos para una escuela de programación.",
          en: "Design of instructional sequences, preparation of accessible technical documentation and delivery of hands-on workshops for a programming school.",
        },
      ],
    },
    {
      id: "e1a2b3c4-0007-4000-a000-000000000007",
      role: { es: "Auxiliar de Informática", en: "IT Assistant" },
      org: "Secretaría de la Defensa Nacional (SEDENA · Oaxaca)",
      period: { start: "2017-09-01", end: "2018-07-01" },
      bullets: [
        {
          es: "Gestión de bases de datos, mantenimiento de sistemas y consolidación de grandes volúmenes de información del personal estatal mediante reportes estadísticos en Excel.",
          en: "Database management, system maintenance and consolidation of large volumes of state personnel information through statistical reports in Excel.",
        },
      ],
    },
  ],

  projects: [
    {
      id: "p1a2b3c4-0001-4000-a000-000000000001",
      title: "Merian Framework",
      subtitleEs: "Framework empresarial HTML5 y motor híbrido de presentación e-Learning.",
      subtitleEn: "Enterprise HTML5 framework and hybrid e-Learning presentation engine.",
      url: "https://meriansco.mggzmn91.workers.dev",
      stack: [
        "Vanilla JS (ES6+)",
        "Clean Architecture & SOLID",
        "HTML5",
        "CSS3",
        "IntersectionObserver",
        "ResizeObserver",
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
          bodyEs:
            "Motor capaz de renderizar un mismo contenido bajo dos modos de experiencia, sin dependencias externas:",
          bodyEn:
            "An engine capable of rendering the same content under two experience modes, with no external dependencies:",
          itemsEs: [
            "<strong>Modo diapositivas secuenciales:</strong> navegación lineal estilo PowerPoint paso a paso.",
            "<strong>Modo sitio web navegable:</strong> recorrido por secciones con scroll dinámico y sincronización de visibilidad.",
          ],
          itemsEn: [
            "<strong>Sequential slide mode:</strong> linear, PowerPoint-style step-by-step navigation.",
            "<strong>Navigable website mode:</strong> section-by-section browsing with dynamic scroll and visibility synchronization.",
          ],
        },
        {
          id: "tab-sys",
          labelEs: "Subsistemas modulares",
          labelEn: "Modular subsystems",
          titleEs: "Más de 10 subsistemas bajo Clean Architecture y SOLID",
          titleEn: "Over 10 subsystems under Clean Architecture and SOLID",
          bodyEs:
            "Módulos desacoplados y especializados que garantizan mantenibilidad y escalabilidad:",
          bodyEn:
            "Decoupled, specialized modules that ensure maintainability and scalability:",
          itemsEs: [
            "<strong>Motor de visibilidad:</strong> IntersectionObserver y ResizeObserver.",
            "<strong>Tabla de contenidos:</strong> sincronizada en tiempo real con la sección visible.",
            "<strong>Glosario interactivo:</strong> términos enlazados dentro del contenido.",
            "<strong>Quiz Engine:</strong> motor de evaluaciones con patrón Strategy.",
            "<strong>ConsoleNav:</strong> consola de depuración para QA.",
            "<strong>Audio / Modal Coordinator:</strong> orquestación centralizada de audio y modales.",
          ],
          itemsEn: [
            "<strong>Visibility engine:</strong> IntersectionObserver and ResizeObserver.",
            "<strong>Table of contents:</strong> synchronized in real time with the visible section.",
            "<strong>Interactive glossary:</strong> linked terms within the content.",
            "<strong>Quiz Engine:</strong> assessment engine built with the Strategy pattern.",
            "<strong>ConsoleNav:</strong> debugging console for QA.",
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
            "Subtítulos WebVTT (.vtt) integrados.",
            "Pausa automática al cambiar de pestaña para reducir la carga cognitiva.",
            "Interoperabilidad dual SCORM 1.2 / 2004.",
            "Base de conocimiento técnico de 46 documentos.",
          ],
          itemsEn: [
            "Centralized audio and modal coordination without track overlapping.",
            "Integrated WebVTT (.vtt) subtitles.",
            "Automatic pause on tab change to reduce cognitive load.",
            "Dual SCORM 1.2 / 2004 interoperability.",
            "Technical knowledge base of 46 documents.",
          ],
        },
      ],
    },
  ],

  skills: [
    {
      id: "s1-edu",
      icon: "🎓",
      titleEs: "Tecnología educativa",
      titleEn: "Educational technology",
      bodyEs:
        "Gestión y soporte de LMS, SCORM 1.2/2004, Adobe Captivate, diseño instruccional, método EXD, gamificación (Gameful Learning) y analítica del aprendizaje.",
      bodyEn:
        "LMS management and support, SCORM 1.2/2004, Adobe Captivate, instructional design, EXD method, gamification (Gameful Learning) and learning analytics.",
    },
    {
      id: "s2-a11y",
      icon: "♿",
      titleEs: "Accesibilidad, UX e IA",
      titleEn: "Accessibility, UX and AI",
      bodyEs:
        "Estándares WCAG 2.1 AA, Section 508, ADA, diseño inclusivo, diseño centrado en el usuario (UX), creación multimedia accesible y principios de IA responsable.",
      bodyEn:
        "WCAG 2.1 AA standards, Section 508, ADA, inclusive design, user-centered design (UX), accessible multimedia creation and responsible AI principles.",
    },
    {
      id: "s3-dev",
      icon: "⚙️",
      titleEs: "Desarrollo web",
      titleEn: "Web development",
      bodyEs:
        "JavaScript (ES6+), Clean Architecture & SOLID, Observer APIs, HTML5, CSS3, PHP, Laravel, Vue.js, MySQL y desarrollo de recursos interactivos (SCOs).",
      bodyEn:
        "JavaScript (ES6+), Clean Architecture & SOLID, Observer APIs, HTML5, CSS3, PHP, Laravel, Vue.js, MySQL and development of interactive resources (SCOs).",
    },
    {
      id: "s4-lead",
      icon: "🤝",
      titleEs: "Liderazgo y gestión",
      titleEn: "Leadership and management",
      bodyEs:
        "Liderazgo de equipos de ingeniería, metodologías ágiles, reclutamiento técnico, mentoría, documentación técnica y gestión de presupuestos.",
      bodyEn:
        "Engineering team leadership, agile methodologies, technical recruiting, mentoring, technical documentation and budget management.",
    },
  ],

  education: [
    {
      id: "d1-msc",
      degreeEs: "Maestría en Tecnología Educativa y Competencias Digitales",
      degreeEn: "Master's Degree in Educational Technology and Digital Competencies",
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

  certifications: [
    { id: "c-01", title: "Google UX Design Professional Certificate (v.3)", issuer: "Coursera", year: "2026", category: "lxd" },
    { id: "c-02", title: "Learning Experience Design: Orientation to the Profession", issuer: "University of Michigan", year: "2026", category: "lxd" },
    { id: "c-03", title: "Create Video, Audio and Infographics for Online Learning", issuer: "Macquarie University", year: "2026", category: "lxd" },
    { id: "c-04", title: "An Introduction to Accessibility and Inclusive Design", issuer: "University of Illinois Urbana-Champaign", year: "2026", category: "lxd" },
    { id: "c-05", title: "Instructional Design Foundations and Applications", issuer: "University of Illinois Urbana-Champaign", year: "2026", category: "lxd" },
    { id: "c-06", title: "Instructional Design for Active Learning", issuer: "Tecnológico de Monterrey", year: "2026", category: "lxd" },
    { id: "c-07", title: "Instructional Design Models for Digital Environments", issuer: "Tecnológico de Monterrey", year: "2026", category: "lxd" },
    { id: "c-08", title: "GL101x: Leading Change — Go Beyond Gamification with Gameful Learning", issuer: "University of Michigan", year: "2026", category: "lxd" },
    { id: "c-09", title: "Best Practices in Online Teaching and the Educator's New Role", issuer: "IE Foundation", year: "2020", category: "lxd" },
    { id: "c-10", title: "Responsible AI: Applying AI Principles with Google Cloud", issuer: "Google Cloud", year: "2026", category: "dev" },
    { id: "c-11", title: "Project Management with Agile Methodologies", issuer: "Fundación Telefónica", year: "2021", category: "dev" },
    { id: "c-12", title: "Become a Full-Stack Web Developer", issuer: "LinkedIn Learning", year: "2020", category: "dev" },
    { id: "c-13", title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", year: "2020", category: "dev" },
    { id: "c-14", title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2020", category: "dev" },
    { id: "c-15", title: "Fundamentals of Digital Marketing", issuer: "Google Spain", year: "2017", category: "dev" },
  ],

  languages: [
    { lang: "Español", level: "Nativo", levelEn: "Native", proficiency: 100 },
    { lang: "English", level: "Professional Working", levelEn: "Professional Working", proficiency: 75 },
  ],
};
