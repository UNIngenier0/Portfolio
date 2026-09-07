// Datos del portafolio / Portfolio data.
// Metadatos compartidos (no se traducen) + textos por idioma.

export const profile = {
  name: 'Daniel Rodriguez',
  email: 'dani.s.rodriguez.r@gmail.com',
  phone: '+57 311 364 4718',
  phoneHref: '+573113644718',
  github: 'https://github.com/UNIngenier0',
  githubHandle: 'UNIngenier0',
  linkedin: 'https://www.linkedin.com/in/danrodriguezr',
  linkedinHandle: 'danrodriguezr',
  cv: process.env.PUBLIC_URL + '/CV_Daniel_Rodriguez.pdf',
  location: 'Bogotá, Colombia',
};

// Categorías usadas por el filtro de proyectos.
export const categories = ['all', 'ai', 'fullstack', 'frontend', 'mobile', 'graphics', 'algorithms'];

export const skillGroups = [
  {
    id: 'frontend',
    items: ['React 18', 'TypeScript', 'JavaScript ES6+', 'Next.js', 'Vite', 'Astro',
      'Tailwind CSS', 'HTML5 / CSS3', 'Three.js', 'Redux / Zustand', 'WebSockets', 'Responsive UI/UX'],
  },
  {
    id: 'ai',
    items: ['Computer Vision', 'OpenAI CLIP Embeddings', 'Pinecone', 'ChromaDB / RAG',
      'Metric Fine-Tuning', 'Model Quantization', 'PyTorch', 'Gemini API', 'vLLM', 'YOLO / SAM'],
  },
  {
    id: 'backend',
    items: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JPA / Hibernate', 'Python',
      'FastAPI', 'Flask', 'REST APIs', 'Microservices', 'PostgreSQL', 'Docker', 'AWS EC2 / S3', 'Render'],
  },
  {
    id: 'core',
    items: ['Data Structures', 'Algorithms', 'Competitive Programming', 'C++',
      'Security Auditing', 'Performance Optimization', 'Git Workflow', 'Flutter / Dart'],
  },
];

// Metadatos de experiencia (stack por rol).
export const experienceMeta = [
  { id: 'tustockya', tags: ['React 18', 'TypeScript', 'Vite', 'Tailwind', 'FastAPI', 'Spring Boot 3', 'PostgreSQL', 'CLIP', 'Pinecone', 'Render'] },
  { id: 'agritech', tags: ['React', 'Computer Vision', 'PyTorch', 'Data Viz', 'Colorimetry'] },
  { id: 'research', tags: ['Python', 'NumPy', 'Machine Learning', 'Agent-Based Simulation'] },
];

// Metadatos de proyectos.
export const projectsMeta = [
  {
    id: 'tustockya',
    featured: true,
    category: ['ai', 'fullstack'],
    tags: ['React 18', 'TypeScript', 'FastAPI', 'Spring Boot 3', 'PostgreSQL', 'CLIP', 'Pinecone', 'Docker'],
    repo: 'https://github.com/wallblue4/Production-TuStockYa',
    accent: 'a',
  },
  {
    id: 'emotional',
    featured: true,
    category: ['ai', 'fullstack'],
    tags: ['Astro', 'React', 'Tailwind', 'Java 21', 'Spring Boot 3', 'FastAPI', 'PyTorch', 'NLP'],
    repo: 'https://github.com/CamiloMedina28/chatbot-mental-illness',
    accent: 'b',
  },
  {
    id: 'f1agent',
    featured: true,
    category: ['ai'],
    tags: ['Python', 'LangGraph', 'LangChain', 'Gemini', 'ChromaDB', 'RAG', 'Streamlit', 'OpenF1 API'],
    repo: 'https://github.com/isilvao/Formula101',
    accent: 'c',
  },
  {
    id: 'studybuddy',
    featured: true,
    category: ['mobile', 'fullstack'],
    tags: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Provider', 'i18n'],
    repo: 'https://github.com/UNIngenier0/Study-Buddy',
    accent: 'd',
  },
  {
    id: 'rag',
    featured: false,
    category: ['ai'],
    tags: ['vLLM', 'Streamlit', 'Hugging Face', 'RAG', 'OpenAI SDK'],
    repo: 'https://github.com/UNIngenier0/RAG-Python',
    accent: 'c',
  },
  {
    id: 'gemini',
    featured: false,
    category: ['ai', 'fullstack'],
    tags: ['Python', 'Flask', 'Gemini Pro API', 'JavaScript'],
    repo: 'https://github.com/UNIngenier0/GeminiAIChatbot',
    accent: 'b',
  },
  {
    id: 'visual',
    featured: false,
    category: ['graphics', 'ai'],
    tags: ['Three.js', 'WebGL', 'Unity', 'GLSL Shaders', 'OpenCV', 'MediaPipe', 'YOLO + SAM', 'Stable Diffusion'],
    repo: 'https://github.com/UNIngenier0/Visual-Computing',
    accent: 'a',
  },
  {
    id: 'competitive',
    featured: false,
    category: ['algorithms'],
    tags: ['C++', 'Codeforces', 'AtCoder', 'LeetCode', 'DP', 'Graphs', 'Data Structures'],
    repo: 'https://github.com/UNIngenier0/Competitive-Programing',
    accent: 'd',
  },
  {
    id: 'numeric',
    featured: false,
    category: ['algorithms'],
    tags: ['Python', 'NumPy', 'SymPy', 'Pandas', 'Jupyter'],
    repo: 'https://github.com/UNIngenier0/Metodos-Numericos',
    accent: 'c',
  },
  {
    id: 'craft',
    featured: false,
    category: ['fullstack'],
    tags: ['SOLID', 'Design Patterns', 'REST APIs', 'Android', 'SSH', 'CI/CD'],
    repo: 'https://github.com/UNIngenier0/Git-push-sin-miedo',
    accent: 'b',
  },
  {
    id: 'frontlab',
    featured: false,
    category: ['frontend'],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'DOM API', 'Web Audio'],
    repo: 'https://github.com/UNIngenier0/Frontend',
    accent: 'a',
  },
];

export const content = {
  es: {
    lang: 'es',
    nav: {
      about: 'Sobre mí',
      skills: 'Skills',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto',
      cv: 'Descargar CV',
      menu: 'Abrir menú',
    },
    hero: {
      badge: 'Disponible para nuevos retos',
      greeting: 'Hola, soy',
      role: 'Frontend & AI Integration Engineer',
      sub: 'Full-Stack · Computer Vision & IA Aplicada',
      pitch: 'Ingeniero de software mid-senior que construye interfaces de alto rendimiento en React y TypeScript, y las conecta con modelos de IA en producción: visión por computador, embeddings CLIP y bases de datos vectoriales. Todo respaldado por backend sólido en Spring Boot y FastAPI, y por años de programación competitiva.',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Hablemos',
      scroll: 'Desliza',
      stats: [
        { value: 'Top 50', label: 'Nacional ICPC 2024' },
        { value: '<100ms', label: 'Búsqueda visual con CLIP' },
        { value: '-35%', label: 'Tiempo de carga optimizado' },
        { value: '3', label: 'Idiomas (ES · EN · FR)' },
      ],
    },
    about: {
      title: 'Sobre mí',
      kicker: 'Quién soy',
      p1: 'Soy Daniel Rodriguez, ingeniero de Sistemas y Computación de la Universidad Nacional de Colombia. Me especializo en arquitectura frontend moderna —React 18, TypeScript, Next.js, Tailwind— y en llevar modelos de inteligencia artificial desde el notebook hasta producción.',
      p2: 'Mi trabajo vive en la intersección entre esas dos cosas: dashboards que procesan flujos de trabajo multi-rol, módulos de búsqueda visual que responden en menos de 100 ms, y microservicios en Java y Python que los sostienen. También audito seguridad y optimizo rendimiento, porque un producto bonito que filtra tokens o tarda cinco segundos en cargar no sirve.',
      p3: 'Antes de eso pasé tres años en programación competitiva (Top 50 nacional en ICPC 2024), y esa disciplina se nota: pienso en complejidad, en límites de memoria y en el caso borde que nadie probó.',
      highlights: [
        { k: 'Enfoque', v: 'Frontend de alto rendimiento + IA aplicada' },
        { k: 'Backend', v: 'Java 21 / Spring Boot 3 · Python / FastAPI' },
        { k: 'Base', v: 'Algoritmos y estructuras de datos' },
        { k: 'Ubicación', v: 'Bogotá, Colombia · Remoto' },
      ],
    },
    skills: {
      title: 'Stack técnico',
      kicker: 'Con qué construyo',
      lead: 'Herramientas que uso a diario, agrupadas por dominio.',
      groups: {
        frontend: { name: 'Arquitectura Frontend', desc: 'Interfaces rápidas, accesibles y mantenibles.' },
        ai: { name: 'IA & Machine Learning', desc: 'De la inferencia al producto: visión, embeddings y RAG.' },
        backend: { name: 'Backend & Cloud', desc: 'APIs, seguridad y despliegue.' },
        core: { name: 'Fundamentos de CS', desc: 'Lo que sostiene todo lo demás.' },
      },
    },
    experience: {
      title: 'Experiencia',
      kicker: 'Trayectoria profesional',
      items: {
        tustockya: {
          role: 'Lead Frontend & AI Solutions Engineer',
          company: 'TuStockYa — Plataforma de inventario y e-commerce de calzado',
          place: 'Bogotá, Colombia',
          period: 'May 2025 — Actualidad',
          bullets: [
            'Diseñé y entregué el frontend de nivel empresarial con React 18, TypeScript, Vite y Tailwind CSS, con dashboards de alto volumen para flujos multi-rol (administradores, gerentes, mensajeros).',
            'Construí un módulo de búsqueda visual con IA integrando embeddings de imagen de OpenAI CLIP con una base vectorial Pinecone, habilitando consulta de inventario por cámara en tiempo real con scoring de similitud por debajo de 100 ms.',
            'Desarrollé microservicios de API en Render con FastAPI y Spring Boot 3, implementando seguridad JWT, control de acceso por roles (RBAC) y operaciones transaccionales de base de datos.',
            'Lideré auditorías de seguridad full-stack y afinamiento de rendimiento: resolví fugas de estado en cliente y tokens hardcodeados, y reduje el tiempo de carga del bundle en 35% con code splitting dinámico.',
          ],
        },
        agritech: {
          role: 'Frontend & AI Integration Developer',
          company: 'Casos de estudio de Visión por Computador en Agricultura (Altiplano Andino)',
          place: 'Colombia',
          period: 'Ene 2026 — Actualidad',
          bullets: [
            'Diseñé y construi un dashboard web interactivo para inferencia agricola en tiempo real, convirtiendo métricas complejas de modelos de visión en flujos visuales de alta usabilidad.',
            'Integré pipelines del lado del cliente con modelos de visión afinados para pronóstico de cosecha a 14 días a partir de fotografía estandarizada con calibración colorimétrica automatizada.',
            'Desplegué una interfaz de analítica de salud ganadera en tiempo real para scoring automatizado de anemia FAMACHA, conectando pipelines de inferencia con componentes de visualización de datos.',
          ],
        },
        research: {
          role: 'Asistente de Investigación — Machine Learning & Simulaciones',
          company: 'Universidad Nacional de Colombia',
          place: 'Bogotá, Colombia',
          period: 'Ene 2025 — Dic 2025',
          bullets: [
            'Desarrollé modelos de simulación epidemiológica basados en agentes y pipelines de machine learning en Python, analizando métricas de propagación en sistemas complejos con algoritmos matemáticos optimizados.',
          ],
        },
      },
    },
    projects: {
      title: 'Proyectos',
      kicker: 'Lo que he construido',
      lead: 'Una selección de trabajo profesional, académico y personal. Filtra por área.',
      featuredLabel: 'Destacado',
      filters: {
        all: 'Todos', ai: 'IA / ML', fullstack: 'Full-Stack',
        frontend: 'Frontend', mobile: 'Móvil', graphics: 'Gráficos 3D', algorithms: 'Algoritmos',
      },
      repoLabel: 'Ver código',
      privateLabel: 'Repositorio privado',
      empty: 'No hay proyectos en esta categoría.',
      items: {
        tustockya: {
          title: 'TuStockYa',
          subtitle: 'Plataforma de inventario y ventas en producción',
          desc: 'Sistema completo de gestión de inventario y ventas para calzado deportivo. Backend FastAPI con más de quince módulos —inventario, ventas, transferencias, mayoreo, devoluciones, gastos, descuentos, mensajería y clasificación por video— sobre PostgreSQL, con JWT, RBAC, Cloudinary y despliegue en Docker/Render. El frontend en React 18 + TypeScript incluye búsqueda visual por cámara con embeddings CLIP.',
        },
        emotional: {
          title: 'Plataforma de Apoyo Emocional con IA',
          subtitle: 'Arquitectura de tres servicios',
          desc: 'Aplicación web full-stack de acompañamiento emocional. UI de alta respuesta en Astro + React con Tailwind 4, autenticación y lógica de negocio en Spring Boot 3 sobre Java 21, y un servicio de IA independiente en FastAPI que ejecuta modelos NLP Transformer en PyTorch. Los tres servicios se comunican en tiempo real.',
        },
        f1agent: {
          title: 'Formula 101',
          subtitle: 'Agente ReAct de Fórmula 1 con RAG',
          desc: 'Agente conversacional construido con LangGraph y LangChain sobre Gemini, con 14 herramientas propias: datos en vivo de la API OpenF1 (posiciones, pit stops, tiempos de vuelta, clima), histórico desde 1950 vía Jolpica/Ergast y búsqueda semántica sobre una base de conocimiento local en ChromaDB con embeddings text-embedding-004. La interfaz en Streamlit transmite la respuesta token a token mientras el agente razona, y una caché TTL (60 s para datos en vivo, 1 h para históricos) evita llamadas repetidas a las APIs. Proyecto final de Sistemas Inteligentes en la Universidad Nacional.',
        },
        studybuddy: {
          title: 'Study Buddy',
          subtitle: 'App movil multiplataforma de estudio',
          desc: 'Aplicación Flutter para Android, iOS, web y escritorio con backend Firebase. Incluye flashcards con animación de volteo, juego de parejas, ranking competitivo, módulo de comunidad, traducción, autenticación y localización multi-idioma con arquitectura por providers.',
        },
        rag: {
          title: 'RAG-Python',
          subtitle: 'LLM servido localmente + recuperación',
          desc: 'Pipeline de Retrieval-Augmented Generation con un LLM servido localmente mediante vLLM, integración con Hugging Face Hub y una interfaz conversacional en Streamlit. Incluye scripts de descarga de modelos y lanzamiento tanto local como en Colab.',
        },
        gemini: {
          title: 'Gemini AI Chatbot',
          subtitle: 'Web app conversacional',
          desc: 'Aplicación web en Flask que consume la API de Gemini Pro para conversación en tiempo real, con interfaz propia y manejo de límites de tasa. Desplegada en la nube.',
        },
        visual: {
          title: 'Laboratorio de Computación Visual',
          subtitle: 'Más de 60 talleres de gráficos y visión',
          desc: 'Colección extensa de trabajo en gráficos por computador y visión: shaders GLSL, materiales PBR en Unity y Three.js, transformaciones jerárquicas, proyecciones y cámaras virtuales, rasterización, mapeo UV, un mundo estilo Minecraft en Three.js, calibración de cámaras con OpenCV, detección de gestos con MediaPipe, segmentación YOLO + SAM y generación con Stable Diffusion.',
        },
        competitive: {
          title: 'Programación Competitiva',
          subtitle: 'ICPC · Codeforces · AtCoder · LeetCode',
          desc: 'Repositorio con años de soluciones en C++: contests de Codeforces (Div 2, 3 y 4), AtCoder Huawei Contest, LeetCode, siete rondas del Training Camp 2023 y material de clase organizado por tema —backtracking, búsqueda binaria, grafos, programación dinámica y estructuras de datos avanzadas.',
        },
        numeric: {
          title: 'Métodos Numéricos',
          subtitle: 'Analisis numérico y cómputo científico',
          desc: 'Laboratorios y quizzes en Jupyter sobre series aritméticas y geometricas, sumas de potencias, computación simbólica con SymPy, NumPy y Pandas, además de trabajo en computación cuántica.',
        },
        craft: {
          title: 'Ingeniería de Software Aplicada',
          subtitle: 'SOLID, patrones y buenas prácticas',
          desc: 'Conjunto de talleres de ingeniería: principios SOLID, patrones de diseño, consumo y diseño de APIs REST, una prueba técnica de Android, laboratorio de SSH y flujo de trabajo con GitHub Actions.',
        },
        frontlab: {
          title: 'Laboratorio Frontend',
          subtitle: 'Fundamentos de web sin frameworks',
          desc: 'Proyectos de JavaScript puro: un reproductor de música funcional, validación de formularios con feedback animado y páginas construidas desde cero para dominar DOM, CSS y accesibilidad antes de los frameworks.',
        },
      },
    },
    achievements: {
      title: 'Logros y formación',
      kicker: 'Reconocimientos',
      awards: [
        {
          title: 'Top 50 Nacional — Finalista ICPC 2024',
          org: 'International Collegiate Programming Contest · Colombia',
          desc: 'Top 50 a nivel nacional resolviendo retos algorítmicos complejos, optimizando tiempo de ejecución y límites de memoria en programación dinámica, teoría de grafos y análisis métrico.',
        },
        {
          title: 'Competidor de Programación Competitiva 2022 — 2024',
          org: 'Huawei ATCoder Contest & Grupo Universidad Nacional · Colombia',
          desc: 'Diseño de algoritmos altamente eficientes en C++ para optimización de estructuras de datos avanzadas y benchmarks de codificación competitiva.',
        },
      ],
      educationTitle: 'Educación',
      education: [
        {
          degree: 'Ingeniería de Sistemas y Computación',
          org: 'Universidad Nacional de Colombia · Bogotá',
          period: '',
          desc: 'Énfasis en arquitectura de software, machine learning, algoritmos aplicados e ingeniería de sistemas web.',
        },
        {
          degree: 'Certificado en Data Science Aplicada & Machine Learning',
          org: 'Universidad de los Andes',
          period: 'Feb 2025',
          desc: 'Formación especializada avanzada en modelado estadístico, fine-tuning de redes neuronales y pipelines de machine learning.',
        },
      ],
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo', pct: 100 },
        { name: 'Inglés', level: 'Fluido · C1', pct: 88 },
        { name: 'Francés', level: 'B2', pct: 65 },
      ],
    },
    contact: {
      title: 'Hablemos',
      kicker: 'Contacto',
      lead: 'Estoy abierto a roles full-stack, frontend o de integración de IA, presenciales en Bogotá o remotos. Escríbeme y te respondo.',
      emailLabel: 'Correo',
      phoneLabel: 'Teléfono',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cta: 'Enviar correo',
      copy: 'Copiar',
      copied: '¡Copiado!',
    },
    footer: {
      built: 'Construido con React desde cero.',
      rights: 'Todos los derechos reservados.',
    },
    a11y: {
      toggleLang: 'Cambiar idioma',
      toggleTheme: 'Cambiar tema',
      backToTop: 'Volver arriba',
    },
  },

  en: {
    lang: 'en',
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      cv: 'Download CV',
      menu: 'Open menu',
    },
    hero: {
      badge: 'Open to new opportunities',
      greeting: 'Hi, I am',
      role: 'Frontend & AI Integration Engineer',
      sub: 'Full-Stack · Computer Vision & Applied AI',
      pitch: 'Mid-senior software engineer building high-performance interfaces in React and TypeScript, and wiring them to AI models in production: computer vision, CLIP embeddings and vector databases. Backed by solid backend work in Spring Boot and FastAPI, and years of competitive programming.',
      ctaProjects: 'View projects',
      ctaContact: 'Let us talk',
      scroll: 'Scroll',
      stats: [
        { value: 'Top 50', label: 'Nationwide ICPC 2024' },
        { value: '<100ms', label: 'CLIP visual search' },
        { value: '-35%', label: 'Bundle load time' },
        { value: '3', label: 'Languages (ES · EN · FR)' },
      ],
    },
    about: {
      title: 'About me',
      kicker: 'Who I am',
      p1: 'I am Daniel Rodriguez, a Systems & Computer Engineer from Universidad Nacional de Colombia. I specialize in modern frontend architecture —React 18, TypeScript, Next.js, Tailwind— and in taking AI models from the notebook all the way to production.',
      p2: 'My work lives at the intersection of both: dashboards that handle multi-role workflows, visual search modules that answer in under 100 ms, and the Java and Python microservices holding them up. I also run security audits and performance tuning, because a beautiful product that leaks tokens or takes five seconds to load is not a product.',
      p3: 'Before that I spent three years in competitive programming (Top 50 nationwide at ICPC 2024), and it shows: I think in complexity, memory limits, and the edge case nobody tested.',
      highlights: [
        { k: 'Focus', v: 'High-performance frontend + applied AI' },
        { k: 'Backend', v: 'Java 21 / Spring Boot 3 · Python / FastAPI' },
        { k: 'Foundation', v: 'Algorithms & data structures' },
        { k: 'Location', v: 'Bogotá, Colombia · Remote' },
      ],
    },
    skills: {
      title: 'Tech stack',
      kicker: 'What I build with',
      lead: 'Tools I use day to day, grouped by domain.',
      groups: {
        frontend: { name: 'Frontend Architecture', desc: 'Fast, accessible, maintainable interfaces.' },
        ai: { name: 'AI & Machine Learning', desc: 'From inference to product: vision, embeddings and RAG.' },
        backend: { name: 'Backend & Cloud', desc: 'APIs, security and deployment.' },
        core: { name: 'CS Fundamentals', desc: 'What holds everything else up.' },
      },
    },
    experience: {
      title: 'Experience',
      kicker: 'Professional track record',
      items: {
        tustockya: {
          role: 'Lead Frontend & AI Solutions Engineer',
          company: 'TuStockYa — Footwear inventory & e-commerce platform',
          place: 'Bogotá, Colombia',
          period: 'May 2025 — Present',
          bullets: [
            'Architected and delivered the enterprise-grade frontend using React 18, TypeScript, Vite and Tailwind CSS, engineering high-throughput dashboards for multi-role workflows (admins, managers, couriers).',
            'Engineered an AI visual search module integrating OpenAI CLIP image embeddings with a Pinecone vector database, enabling real-time camera-based inventory lookup with sub-100ms similarity scoring.',
            'Developed resilient backend API microservices on Render using FastAPI and Spring Boot 3, implementing JWT security, Role-Based Access Control (RBAC) and transactional database operations.',
            'Led full-stack security audits and performance tuning, resolving critical client-side state leaks and hardcoded token vulnerabilities, and reducing bundle load time by 35% through dynamic code splitting.',
          ],
        },
        agritech: {
          role: 'Frontend & AI Integration Developer',
          company: 'Computer Vision in Agriculture Case Studies (Andean Highlands)',
          place: 'Colombia',
          period: 'Jan 2026 — Present',
          bullets: [
            'Designed and built an interactive web dashboard for real-time agricultural AI inferencing, converting complex computer vision model metrics into high-usability visual workflows.',
            'Integrated client-side pipelines with fine-tuned computer vision models for 14-day harvest forecasting from standardized photography using automated colorimetric calibration.',
            'Deployed a real-time livestock health analytics UI for automated FAMACHA anemia scoring, connecting model inference pipelines with intuitive front-end data visualization components.',
          ],
        },
        research: {
          role: 'Research Assistant — Machine Learning & Simulations',
          company: 'Universidad Nacional de Colombia',
          place: 'Bogotá, Colombia',
          period: 'Jan 2025 — Dec 2025',
          bullets: [
            'Developed agent-based epidemiological simulation models and machine learning pipelines in Python, analyzing complex system propagation metrics with optimized mathematical algorithms.',
          ],
        },
      },
    },
    projects: {
      title: 'Projects',
      kicker: 'What I have built',
      lead: 'A selection of professional, academic and personal work. Filter by area.',
      featuredLabel: 'Featured',
      filters: {
        all: 'All', ai: 'AI / ML', fullstack: 'Full-Stack',
        frontend: 'Frontend', mobile: 'Mobile', graphics: '3D Graphics', algorithms: 'Algorithms',
      },
      repoLabel: 'View code',
      privateLabel: 'Private repository',
      empty: 'No projects in this category.',
      items: {
        tustockya: {
          title: 'TuStockYa',
          subtitle: 'Production inventory & sales platform',
          desc: 'End-to-end inventory and sales system for athletic footwear. FastAPI backend with fifteen-plus modules —inventory, sales, transfers, wholesale, returns, expenses, discounts, courier logistics and video classification— on PostgreSQL, with JWT, RBAC, Cloudinary and Docker/Render deployment. The React 18 + TypeScript frontend includes camera-based visual search powered by CLIP embeddings.',
        },
        emotional: {
          title: 'AI Emotional Support Platform',
          subtitle: 'Three-service architecture',
          desc: 'Full-stack emotional support web application. High-responsiveness UI in Astro + React with Tailwind 4, authentication and business logic in Spring Boot 3 on Java 21, and a standalone FastAPI AI service running PyTorch NLP Transformer models. All three services communicate in real time.',
        },
        f1agent: {
          title: 'Formula 101',
          subtitle: 'F1 ReAct agent with RAG',
          desc: 'Conversational agent built with LangGraph and LangChain on top of Gemini, exposing 14 custom tools: live data from the OpenF1 API (positions, pit stops, lap times, weather), historical records back to 1950 through Jolpica/Ergast, and semantic search over a local ChromaDB knowledge base using text-embedding-004 embeddings. The Streamlit interface streams the answer token by token while the agent reasons, and a TTL cache (60 s for live data, 1 h for historical) avoids repeated API calls. Final project for Intelligent Systems at Universidad Nacional de Colombia.',
        },
        studybuddy: {
          title: 'Study Buddy',
          subtitle: 'Cross-platform study mobile app',
          desc: 'Flutter application for Android, iOS, web and desktop with a Firebase backend. Features flip-animated flashcards, a matching-pairs game, competitive ranking, a community module, translation, authentication and multi-language localization on a provider-based architecture.',
        },
        rag: {
          title: 'RAG-Python',
          subtitle: 'Self-hosted LLM + retrieval',
          desc: 'Retrieval-Augmented Generation pipeline with an LLM served locally through vLLM, Hugging Face Hub integration and a Streamlit conversational interface. Includes model download scripts and launchers for both local and Colab environments.',
        },
        gemini: {
          title: 'Gemini AI Chatbot',
          subtitle: 'Conversational web app',
          desc: 'Flask web application consuming the Gemini Pro API for real-time conversation, with a custom interface and rate-limit handling. Deployed to the cloud.',
        },
        visual: {
          title: 'Visual Computing Lab',
          subtitle: '60+ graphics and vision workshops',
          desc: 'Extensive body of computer graphics and vision work: GLSL shaders, PBR materials in Unity and Three.js, hierarchical transformations, projections and virtual cameras, rasterization, UV mapping, a Minecraft-style world in Three.js, camera calibration with OpenCV, gesture detection with MediaPipe, YOLO + SAM segmentation and Stable Diffusion generation.',
        },
        competitive: {
          title: 'Competitive Programming',
          subtitle: 'ICPC · Codeforces · AtCoder · LeetCode',
          desc: 'Years of C++ solutions: Codeforces contests (Div 2, 3 and 4), AtCoder Huawei Contest, LeetCode, seven rounds of Training Camp 2023 and class material organized by topic —backtracking, binary search, graphs, dynamic programming and advanced data structures.',
        },
        numeric: {
          title: 'Numerical Methods',
          subtitle: 'Numerical analysis & scientific computing',
          desc: 'Jupyter labs and quizzes covering arithmetic and geometric series, power sums, symbolic computation with SymPy, NumPy and Pandas, plus quantum computing work.',
        },
        craft: {
          title: 'Applied Software Engineering',
          subtitle: 'SOLID, patterns and good practice',
          desc: 'A set of engineering workshops: SOLID principles, design patterns, consuming and designing REST APIs, an Android technical test, an SSH lab and GitHub Actions workflow.',
        },
        frontlab: {
          title: 'Frontend Lab',
          subtitle: 'Web fundamentals without frameworks',
          desc: 'Vanilla JavaScript projects: a working music player, form validation with animated feedback, and pages built from scratch to master the DOM, CSS and accessibility before reaching for frameworks.',
        },
      },
    },
    achievements: {
      title: 'Achievements & education',
      kicker: 'Recognition',
      awards: [
        {
          title: 'Top 50 Nationwide — ICPC 2024 Finalist',
          org: 'International Collegiate Programming Contest · Colombia',
          desc: 'Achieved Top 50 standing nationwide by solving complex algorithmic challenges, optimizing execution time and memory limits in dynamic programming, graph theory and metric analysis.',
        },
        {
          title: 'Competitive Programming Competitor 2022 — 2024',
          org: 'Huawei ATCoder Contest & Universidad Nacional Group · Colombia',
          desc: 'Engineered highly efficient C++ algorithms for advanced data structure optimization and competitive coding benchmarks.',
        },
      ],
      educationTitle: 'Education',
      education: [
        {
          degree: 'Systems & Computer Engineering',
          org: 'Universidad Nacional de Colombia · Bogotá',
          period: '',
          desc: 'Focus on software architecture, machine learning, applied algorithms and web systems engineering.',
        },
        {
          degree: 'Certificate in Applied Data Science & Machine Learning',
          org: 'Universidad de los Andes',
          period: 'Feb 2025',
          desc: 'Advanced specialized training in statistical modeling, neural network fine-tuning and machine learning pipelines.',
        },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native', pct: 100 },
        { name: 'English', level: 'Fluent · C1', pct: 88 },
        { name: 'French', level: 'B2', pct: 65 },
      ],
    },
    contact: {
      title: 'Let us talk',
      kicker: 'Contact',
      lead: 'I am open to full-stack, frontend or AI integration roles, on-site in Bogotá or remote. Reach out and I will get back to you.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cta: 'Send an email',
      copy: 'Copy',
      copied: 'Copied',
    },
    footer: {
      built: 'Built with React from scratch.',
      rights: 'All rights reserved.',
    },
    a11y: {
      toggleLang: 'Switch language',
      toggleTheme: 'Switch theme',
      backToTop: 'Back to top',
    },
  },
};
