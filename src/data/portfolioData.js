export const personalInfo = {
  name: "Nihal Dharpure",
  role: "Software Developer | Java & Full-Stack Development | AI Enthusiast",
  animatedRoles: [
    "Full-Stack Java Developer",
    "Spring Boot & REST Architect",
    "Enterprise Systems Builder",
    "AI Integration & Automation Explorer"
  ],
  tagline: "Architecting high-performance enterprise backends, scalable Java ecosystems, and intelligent AI-augmented digital solutions.",
  bio: "I am a passionate Software Developer with a strong foundation in Java, Spring Boot, MySQL, and modern web technologies. I am pursuing a B.Tech in Information Technology from TGPCET, with a keen interest in building scalable, reliable, and user-friendly applications. I enjoy developing efficient backend systems, creating clean and maintainable code, and exploring AI-powered solutions to solve real-world problems. My goal is to combine strong software engineering skills with modern technologies to build innovative digital experiences.",
  location: "Nagpur, Maharashtra, India",
  email: "nihaldharpure@gmail.com",
  phone: "+91 8854916769",
  linkedin: "https://www.linkedin.com/in/nihaldharpure/",
  github: "https://github.com/nihaldharpure-sketch",
  resumeDriveUrl: "https://drive.google.com/file/d/1F9whrGLO-qsJ5Y6m0kTwd1hRa4UxbT7R/view?usp=sharing",
  avatar: "/image/new_photo.png",

  stats: [
    { label: "Projects Completed", value: "10+", suffix: "" },
    { label: "Core Tech Focus", value: "Java & Spring", suffix: "" },
    { label: "Database Proficiency", value: "MySQL", suffix: "" },
    { label: "Availability", value: "Immediate", suffix: "" }
  ]
};

export const skillsData = {
  backend: {
    title: "Backend Development",
    icon: "Server",
    skills: [
      { name: "Java (SE/EE)", level: "Advanced", desc: "OOP, Collections, Multithreading, Streams, JVM fundamentals" },
      { name: "Spring Boot", level: "Production", desc: "RESTful APIs, Spring Data JPA, Spring Security, Dependency Injection" },
      { name: "PHP", level: "Proficient", desc: "Server-side scripting, modular web apps, backend logic" },
      { name: "CakePHP", level: "Proficient", desc: "Rapid MVC application development, ORM, authentication" },
      { name: "Hibernate / JPA", level: "Proficient", desc: "Object-relational mapping, transactions, caching" },
      { name: "RESTful Web Services", level: "Advanced", desc: "API contract design, status codes, JSON serialization, security" }
    ]
  },
  frontend: {
    title: "Frontend Engineering",
    icon: "Layout",
    skills: [
      { name: "HTML5 & Semantic Web", level: "Advanced", desc: "Accessible markup, SEO-ready structures, web standards" },
      { name: "Modern CSS3", level: "Advanced", desc: "Flexbox, CSS Grid, animations, glassmorphism, responsive UI" },
      { name: "JavaScript (ES6+)", level: "Advanced", desc: "Asynchronous programming, DOM manipulation, modular architecture" },
      { name: "Bootstrap 5", level: "Advanced", desc: "Responsive utility layouts, UI components, custom theming" },
      { name: "React & Vite", level: "Proficient", desc: "Component architecture, hooks, state management, rapid builds" },
      { name: "Tailwind CSS", level: "Proficient", desc: "Utility-first design, custom design tokens, dark/light modes" }
    ]
  },
  database: {
    title: "Database & Storage",
    icon: "Database",
    skills: [
      { name: "MySQL", level: "Advanced", desc: "Relational schema design, normalization (1NF-3NF), indexing, joins" },
      { name: "SQL Query Optimization", level: "Proficient", desc: "Execution plan analysis, complex subqueries, aggregate queries" },
      { name: "Data Modeling", level: "Proficient", desc: "ER diagrams, foreign key constraints, transaction integrity (ACID)" },
      { name: "JDBC / ORM Persistence", level: "Advanced", desc: "Connection pooling, prepared statements, entity management" }
    ]
  },
  tools: {
    title: "Tools & DevOps",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: "Advanced", desc: "Branching strategies, version control, PR workflows, repo maintenance" },
      { name: "Postman", level: "Advanced", desc: "API endpoint testing, request payloads, collection documentation" },
      { name: "VS Code", level: "Advanced", desc: "Full-stack development, debugging, extension configuration" },
      { name: "Eclipse IDE", level: "Advanced", desc: "Java enterprise development, Maven builds, server configuration" },
      { name: "IntelliJ IDEA", level: "Proficient", desc: "Spring Boot ecosystem tooling, refactoring, code inspections" }
    ]
  },
  ai: {
    title: "AI & Automation",
    icon: "Cpu",
    skills: [
      { name: "AI API Integrations", level: "Advanced", desc: "Gemini API, OpenAI SDK, multi-turn chat, structured output" },
      { name: "Desktop Automation", level: "Proficient", desc: "System voice/action triggers, background service automation" },
      { name: "Prompt Engineering", level: "Advanced", desc: "Context injection, system prompts, role orchestration" },
      { name: "AI-Augmented Workflows", level: "Advanced", desc: "GitHub Copilot, modern AI toolchains for rapid prototyping" }
    ]
  }
};

export const featuredProjects = [
  {
    id: "smart-campus-os",
    title: "Smart_CampusOS — College ERP",
    category: "Java & Spring Boot",
    tagline: "Smart Campus Management & Integrated ERP Platform",
    summary: "A centralized ERP web application designed to streamline institutional operations, manage academic information, and organize administrative workflows through a unified interface.",
    thumbnail: "/image/proj8.png",
    accentColor: "#00f2fe",
    stack: ["Java", "Spring Boot", "MySQL", "JavaScript", "HTML5", "CSS3", "Vite"],
    features: [
      "Integrated frontend and backend project architecture with RESTful services.",
      "Organized modules for academic and administrative data management.",
      "Responsive web interface with a modern institutional application structure.",
      "Database integration with connection pooling and ACID transaction guarantees."
    ],
    challenges: [
      "Coordinating complex inter-departmental academic workflows while maintaining ACID database transaction integrity.",
      "Designing a modular RESTful service architecture that balances administrative security with high-throughput query performance."
    ],
    architecture: "Layered Enterprise MVC: Modern Vite & responsive frontend communicating with Spring Boot REST services, backed by MySQL relational persistence and secure role-based authorization.",
    github: "https://github.com/nihaldharpure-sketch/Enterprise-Resource-Planning-System",
    demo: null,
    badge: "Enterprise ERP System"
  },
  {
    id: "autoapply-ai",
    title: "AutoApply AI — Automated Job Hunter",
    category: "AI & Automation",
    tagline: "End-to-End Automated Job Application System, Skill Matching & Live Job Aggregation",
    summary: "A production-ready web application automating the job application pipeline: parses resumes using client-side AI, matches candidate skill profiles with live listings from LinkedIn, Indeed, and Glassdoor, and automates applications with email status alerts.",
    thumbnail: "/image/autoapply.png",
    accentColor: "#3b82f6",
    stack: ["JavaScript (ES6+)", "AI Matching", "PDF.js", "RapidAPI", "Chart.js", "Web3Forms", "Netlify"],
    features: [
      "Client-side resume parsing (PDF/DOCX) extracting technical skills and keywords directly in the browser.",
      "Live job feed aggregation from LinkedIn, Indeed, and Glassdoor powered by RapidAPI.",
      "Algorithmic job compatibility scoring displaying exact percentage match suitability.",
      "One-click automated job application engine with automated email dispatch via Web3Forms.",
      "Interactive application tracking telemetry and performance charts built with Chart.js."
    ],
    challenges: [
      "Extracting structured skill sets and technical keywords from unstructured PDF/DOCX resume buffers purely in the browser.",
      "Normalizing disparate job data schemas from multiple third-party job search APIs into unified dashboard cards without rate limit bottlenecks."
    ],
    architecture: "Zero-Backend Client Architecture: Pure vanilla JavaScript engine orchestrating PDF.js for resume parsing, Chart.js for application telemetry, RapidAPI for live job fetching, and Web3Forms for asynchronous webhook notifications.",
    github: "https://github.com/nihaldharpure-sketch/AutoApply-AI-Job-Hunter-",
    demo: "https://glowing-griffin-e01168.netlify.app/",
    badge: "AI Automation Platform"
  },
  {
    id: "hrms",
    title: "HRMS — Human Resource Management System",
    category: "Java & Spring Boot",
    tagline: "End-to-End Enterprise Employee Lifecycle, Payroll Processing, and Attendance Engine",
    summary: "An integrated Human Resource Management System developed to automate corporate operations, employee record keeping, leave approval pipelines, and payroll computations with audit-ready accuracy.",
    thumbnail: "/image/proj9.png",
    accentColor: "#8b5cf6",
    stack: ["Java / Spring Boot", "CakePHP / PHP", "MySQL", "JavaScript", "HTML5/CSS3", "REST APIs"],
    features: [
      "Employee directory with personal details, department hierarchy, and job history.",
      "Leave management system with automated leave balance calculation and supervisor approvals.",
      "Payroll calculation engine factoring in basic allowances, deductions, and tax withholdings.",
      "Daily attendance logging with monthly timesheet summaries and analytics."
    ],
    challenges: [
      "Designing a payroll computation logic capable of handling dynamic salary structures and customizable deductions.",
      "Multi-role security ensuring confidential compensation data is accessible only by authorized HR leadership."
    ],
    architecture: "Service-oriented backend with relational database schema for employee records, attendance records, and pay slips. Secured with token/session validation and parameterized database interactions.",
    github: "https://github.com/nihaldharpure-sketch",
    demo: null,
    badge: "Corporate HR Solution"
  },
  {
    id: "task-management-system",
    title: "TaskFlow — Agile Task Management System",
    category: "Enterprise & Full-Stack",
    tagline: "Collaborative Agile Productivity & Workflow Tracker with Real-Time Updates",
    summary: "A sleek productivity management suite allowing professionals and teams to organize tasks across configurable pipeline stages, set milestone deadlines, and track completion progress with an intuitive UI.",
    thumbnail: "/image/proj7.png",
    accentColor: "#10b981",
    stack: ["JavaScript", "HTML5", "CSS3", "MySQL", "PHP / Java Backend", "Tailwind CSS"],
    features: [
      "Kanban-style task organization with status stages (To-Do, In-Progress, Review, Completed).",
      "Priority flagging (Critical, High, Medium, Low) and deadline alerts.",
      "Instant search, category tags, and multi-criteria task filtering.",
      "Persistent database storage with status history and user attribution."
    ],
    challenges: [
      "Maintaining smooth, latency-free UI state updates while synchronizing state changes to the MySQL database.",
      "Preventing race conditions when updating task ordering and stage positions."
    ],
    architecture: "Client-side state management coupled with RESTful CRUD endpoints. Employs optimistic UI rendering backed by asynchronous validation and relational transaction guarantees.",
    github: "https://github.com/nihaldharpure-sketch",
    demo: null,
    badge: "Productivity Suite"
  },
  {
    id: "doctor-appointment",
    title: "Doctor Appointment Booking System",
    category: "Enterprise & Full-Stack",
    tagline: "Healthcare Consultation Scheduler with Real-Time Slot Availability & Patient Records",
    summary: "A dedicated healthcare consultation and appointment scheduling platform featuring specialty doctor directories, real-time slot availability matrices, and instant booking confirmation workflows.",
    thumbnail: "/image/proj6.png",
    accentColor: "#06b6d4",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap 5", "HTML5", "CSS3"],
    features: [
      "Doctor discovery and specialty filtering across medical departments.",
      "Dynamic slot availability matrix preventing double-bookings.",
      "Patient booking confirmation workflows with automated scheduling reminders.",
      "Admin panel for doctors and clinic staff to manage daily appointment queues."
    ],
    challenges: [
      "Managing concurrent booking attempts for identical consultation time slots without race conditions.",
      "Creating an accessible, high-contrast user interface tailored for diverse patient demographics."
    ],
    architecture: "Modular MVC architecture using PHP backend services and MySQL relational database to manage appointments, doctor profiles, and time-slot allocations.",
    github: "https://github.com/nihaldharpure-sketch",
    demo: null,
    badge: "Healthcare Portal"
  },
  {
    id: "easy-education-website",
    title: "Easy-Education-Website",
    category: "Enterprise & Full-Stack",
    tagline: "Bridging the Gap Between Culinary Exploration, Learning & Problem-Solving",
    summary: "The \"Easy Education\" project aims to bridge the gap between culinary exploration and education, focusing on the importance of learning and problem-solving to help learners maintain balance in life and achieve their goals.",
    thumbnail: "/image/proj2.png",
    accentColor: "#ec4899",
    stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Responsive Design"],
    features: [
      "Integrated learning framework bridging practical exploration with structured education.",
      "Focus on problem-solving methodologies, mental balance, and lifelong goal setting.",
      "Interactive learning modules with clean categorization and resource delivery.",
      "Responsive and accessible web layout optimized for multi-device educational access."
    ],
    challenges: [
      "Harmoniously structuring diverse learning domains into an intuitive, user-friendly interface.",
      "Optimizing responsive web components for fast loading across desktop and mobile devices."
    ],
    architecture: "Client-Server Web Architecture: Clean semantic frontend built with HTML5, CSS3, and JavaScript interacting with backend services and MySQL relational storage for curriculum delivery.",
    github: "https://github.com/nihaldharpure-sketch/Easy-Education-Website",
    demo: null,
    badge: "Educational Platform"
  },
  {
    id: "farmtech-solution",
    title: "FarmTech — Smart Agricultural System",
    category: "Enterprise & Full-Stack",
    tagline: "Intelligent Agricultural Management, Crop Advisory & Farm Resource Dashboard",
    summary: "An agricultural dashboard and farm management web application providing farmers with smart crop guidance, weather condition integration, and farming inventory tracking for sustainable agriculture.",
    thumbnail: "/image/proj4.png",
    accentColor: "#22c55e",
    stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "REST APIs"],
    features: [
      "Crop recommendation engine based on seasonal soil parameters and weather conditions.",
      "Farm inventory tracking for seeds, fertilizers, and equipment stocks.",
      "Integrated weather forecast alerts for optimal irrigation planning.",
      "Visual dashboard with yield estimations and sustainability metrics."
    ],
    challenges: [
      "Integrating disparate agricultural data feeds into actionable advice for farmers.",
      "Designing a lightweight, high-performance web interface functional even on low-bandwidth rural networks."
    ],
    architecture: "PHP backend with MySQL database storing crop matrices and inventory records, coupled with asynchronous weather API queries.",
    github: "https://github.com/nihaldharpure-sketch/FarmTech-Smart-Agricultural-System",
    demo: null,
    badge: "AgriTech & IoT"
  },
  {
    id: "weather-intelligence",
    title: "Weather Intelligence Application",
    category: "Frontend & Web",
    tagline: "Real-Time Atmospheric Forecasts with Dynamic Visual Climatic Adaptation",
    summary: "A real-time meteorological forecasting web application utilizing OpenWeather API, featuring geolocation detection, city search, and atmospheric temperature visual themes.",
    thumbnail: "/image/proj1.png",
    accentColor: "#38bdf8",
    stack: ["JavaScript (ES6+)", "OpenWeather API", "CSS3 Animations", "HTML5", "Geolocation"],
    features: [
      "Live temperature, humidity, wind velocity, and multi-day forecast retrieval.",
      "Instant city search with automatic browser geolocation fallback.",
      "Dynamic atmospheric themes adapting visual ambiance to current local weather conditions.",
      "Mobile-responsive, high-performance DOM manipulation with zero external dependencies."
    ],
    challenges: [
      "Gracefully handling API rate limits, invalid query strings, and network latency with intuitive fallback states.",
      "Creating smooth CSS gradient transitions reflecting live atmospheric shifts."
    ],
    architecture: "Single-page asynchronous web client leveraging Fetch API with response caching and reactive DOM rendering.",
    github: "https://github.com/nihaldharpure-sketch",
    demo: null,
    badge: "Live Weather API"
  },
  {
    id: "netflix-clone",
    title: "StreamFlix — Entertainment Streaming Platform",
    category: "Frontend & Web",
    tagline: "Cinematic Streaming Platform Interface with Dynamic Content Carousels",
    summary: "A modern, high-fidelity video streaming platform user interface featuring responsive hero showcases, multi-category movie carousels, and engaging interactive preview states.",
    thumbnail: "/image/proj5.png",
    accentColor: "#ef4444",
    stack: ["React", "JavaScript (ES6+)", "CSS3", "HTML5", "REST APIs", "Responsive UI"],
    features: [
      "Immersive hero banner with dynamic backdrop visuals and action triggers.",
      "Horizontal content carousels categorized by genre, trending titles, and new releases.",
      "Responsive design optimized across mobile devices, tablets, and desktop displays.",
      "Modern glassmorphism elements, dark mode aesthetics, and micro-interactions."
    ],
    challenges: [
      "Engineering fluid horizontal scrolling and thumbnail hover transitions without frame drops.",
      "Replicating pixel-accurate cinematic layout standards with modular component hierarchies."
    ],
    architecture: "Component-driven frontend architecture utilizing modular CSS and responsive grid/flexbox layouts for dynamic multimedia presentation.",
    github: "https://github.com/nihaldharpure-sketch/StreamFlix-Entertainment-Streaming-Platform",
    demo: null,
    badge: "Streaming UI Platform"
  }
];

export const archiveProjects = [
  {
    id: "temperature-converter",
    title: "Precision Temperature Converter",
    category: "Frontend & Web",
    tagline: "Multi-Scale Thermal Measurement & Real-Time Bidirectional Conversion Engine",
    summary: "A streamlined scientific calculation web tool providing instantaneous, bidirectional conversions across Celsius, Fahrenheit, and Kelvin temperature scales with precision rounding.",
    thumbnail: "/image/proj3.png",
    accentColor: "#f59e0b",
    stack: ["JavaScript", "HTML5", "CSS3 Glassmorphism", "Responsive Design"],
    features: [
      "Real-time bidirectional formula synchronization across Celsius, Fahrenheit, and Kelvin.",
      "Live input validation preventing non-numeric inputs and absolute zero violations.",
      "Aesthetic glassmorphism UI with responsive card layout.",
      "Lightweight, ultra-fast script execution with zero dependency overhead."
    ],
    challenges: [
      "Preventing recursive calculation loops during bidirectional multi-field input events.",
      "Maintaining floating-point precision across reciprocal thermal conversion formulas."
    ],
    architecture: "Event-driven JavaScript client architecture with real-time input event listeners and decoupled arithmetic conversion routines.",
    github: "https://github.com/nihaldharpure-sketch",
    demo: null,
    badge: "Scientific Utility"
  }
];

export const educationTimeline = [
  {
    period: "2021 – 2025",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    institution: "Tulsiramji Gaikwad-Patil College of Engineering and Technology (TGPCET)",
    location: "Nagpur, Maharashtra",
    score: "GPA: 7.03 / 10.0",
    highlights: [
      "Core coursework: Object Oriented Programming with Java, Data Structures & Algorithms, Relational Database Management Systems (MySQL), Software Engineering, Operating Systems.",
      "Developed Smart_CampusOS College ERP and HRMS as major academic capstone projects.",
      "Active participant in technical symposiums, coding challenges, and web technology workshops."
    ]
  },
  {
    period: "2019 – 2021",
    degree: "Higher Secondary Certificate (12th Grade)",
    field: "Science Stream (PCM)",
    institution: "St. Paul Junior College",
    location: "Nagpur, Maharashtra",
    score: "Score: 71.67%",
    highlights: [
      "Rigorous foundation in Mathematics, Physics, and Chemistry.",
      "Developed analytical problem-solving and algorithmic reasoning skills."
    ]
  },
  {
    period: "2019",
    degree: "Secondary School Certificate (10th Grade)",
    field: "General Academic Curriculum",
    institution: "Somalwar High School",
    location: "Nagpur, Maharashtra",
    score: "Score: 60.00%",
    highlights: [
      "Built strong early fundamentals in science, mathematics, and logical comprehension."
    ]
  }
];

export const certifications = [
  {
    title: "AI Tools & Claude Workshop",
    issuer: "Be10x",
    year: "2026",
    issued: "August 2026",
    credentialId: null,
    skills: ["AI-Powered Productivity", "AI Presentation Creation", "Data Analysis with AI", "AI Code & Debug", "Claude AI"]
  },
  {
    title: "Full Stack Java",
    issuer: "Symbiosis Skills & Professional University (Capgemini)",
    year: "2024",
    issued: "Dec 2024",
    credentialId: "PRN: 241115525",
    skills: ["Java Full Stack", "Spring Boot", "Hibernate", "REST APIs", "MySQL"]
  },
  {
    title: "EduSkills Foundation Virtual Internship",
    issuer: "EduSkills Foundation®",
    year: "2024",
    issued: "March 2024",
    credentialId: null,
    skills: ["Artificial Intelligence (AI)", "Machine Learning"]
  }
];

export const courses = [
  {
    title: "Full Stack Java",
    provider: "Tulsiramji Gaikwad-Patil College of Engineering and Technology",
    providerShort: "TGPCET, Nagpur",
    year: "2024",
    skills: ["Java", "Spring Boot", "Full Stack Development", "Database Design"]
  }
];

export const experiences = [
  {
    title: "Software Developer",
    company: "GPG Infotech",
    type: "Full-time",
    period: "Jul 2025 – Present",
    duration: "1 yr 4 mos",
    location: "Nagpur, Maharashtra, India",
    locationType: "On-site",
    current: true,
    description: "Working as a Jr. Software Developer at GPG Infotech Pvt. Ltd., contributing to enterprise software development and gaining real-world experience in production systems and industry workflows.",
    highlights: [
      "Enhancing development skills on production-grade enterprise applications",
      "Collaborating with industry professionals on live software projects",
      "Gaining hands-on experience in full software development lifecycle",
      "Contributing meaningfully to ongoing product and client projects"
    ],
    skills: ["CakePHP", "PHP", "JavaScript", "MySQL", "HTML5", "CSS3"]
  },
  {
    title: "Web Development & Design",
    company: "AND Intern",
    type: "Internship",
    period: "Nov 2023 – Feb 2024",
    duration: "4 mos",
    location: "Bangalore",
    locationType: "Remote",
    current: false,
    description: "Completed a 4-month remote internship in Web Development & Design, building responsive web interfaces and applying modern frontend design principles under industry mentorship.",
    highlights: [
      "Built responsive web pages and user interfaces for client-facing projects",
      "Practiced modern CSS design patterns, layouts, and visual hierarchy",
      "Developed front-end components using HTML, CSS, and JavaScript",
      "Collaborated remotely with design and development teams"
    ],
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"]
  }
];

export const recruiterAssistantKnowledge = {
  greetings: [
    "Hello! I am NEXUS-AI, Nihal Dharpure's portfolio assistant. How can I help you evaluate Nihal's engineering background today?",
    "Greetings! I'm here to provide verified technical insights into Nihal Dharpure's projects, Java & Spring Boot capabilities, and background."
  ],
  suggestedQuestions: [
    "What are Nihal's core technical skills?",
    "Tell me about AutoApply AI (Automated Job Hunter)",
    "Tell me about the Smart_CampusOS ERP project",
    "Tell me about the Easy-Education-Website",
    "What is Nihal's experience with Java & Spring Boot?",
    "What is the JARVIS-X Desktop AI project?",
    "What is Nihal's educational background?",
    "How can I contact Nihal or download his resume?"
  ],
  qaMap: [
    {
      keywords: ["skills", "technologies", "tech stack", "languages", "what does he know", "stack"],
      answer: "Nihal specializes in **Java Full-Stack Development**. His primary core includes:\n- **Backend**: Java (SE/EE, Collections, Multithreading), Spring Boot (REST APIs, Data JPA, Security), PHP, CakePHP, Hibernate.\n- **Frontend**: HTML5, CSS3, JavaScript (ES6+), React, Tailwind CSS, Bootstrap 5, Vite.\n- **Database**: MySQL (Schema design, Indexing, ACID transactions).\n- **Tools**: Git, GitHub, Postman, VS Code, Eclipse, IntelliJ IDEA.\n- **AI & Automation**: Gemini API integrations, Prompt Engineering, Desktop automation scripts.",
      action: { type: "navigate", target: "skills", label: "View Technical Skills" }
    },
    {
      keywords: ["autoapply", "auto apply", "job hunter", "ai job", "job application", "rapidapi", "pdf.js"],
      answer: "**AutoApply AI — Automated Job Hunter** is a full-featured automated job application system built by Nihal from scratch.\n\nKey Highlights:\n- **AI Resume Parsing**: Parses PDF and DOCX resumes client-side using PDF.js and Mammoth to extract candidate skills.\n- **Live Job Listings**: Pulls real job postings from LinkedIn, Indeed, and Glassdoor via RapidAPI.\n- **Smart Match Scoring**: Evaluates candidate competencies and scores job suitability (e.g., 92% match).\n- **Auto Apply & Notifications**: Streamlined application workflow with Web3Forms email notifications after each application.\n- **Zero-Backend Architecture**: 100% browser-based with zero external data leaks, deployed live on Netlify: https://glowing-griffin-e01168.netlify.app/",
      action: { type: "navigate", target: "projects", label: "View AutoApply AI" }
    },
    {
      keywords: ["smart_campusos", "campusos", "college erp", "erp project", "smart campus"],
      answer: "**Smart_CampusOS — College ERP** is an Enterprise Resource Planning System for Smart Campus Management & Integrated ERP operations.\n\nKey Capabilities:\n- **Unified Interface**: Centralized ERP web app streamlining institutional operations, academic info, and administrative workflows.\n- **Architecture**: Integrated frontend and backend structure using **Java, Spring Boot, MySQL, JavaScript, HTML5, CSS3, and Vite**.\n- **Modules**: Organized modules for academic and administrative data management.\n- **Quality**: Responsive web interface, maintainable organization, and robust database integration.",
      action: { type: "navigate", target: "projects", label: "View Smart_CampusOS" }
    },
    {
      keywords: ["easy-education", "easy education", "education website", "education project", "culinary"],
      answer: "**Easy-Education-Website** is an educational platform designed to bridge the gap between culinary exploration and education, focusing on the importance of learning and problem-solving.\n\nKey Highlights:\n- **Mission**: Promotes education as the fundamental right of every human being, helping learners understand challenges, maintain life balance, and set goals for success.\n- **Technology Stack**: HTML5, CSS3, JavaScript, PHP, MySQL, and Responsive Design.\n- **Features**: Interactive learning modules, problem-solving resources, and modern multi-device accessibility.",
      action: { type: "navigate", target: "projects", label: "View Easy-Education" }
    },
    {
      keywords: ["java", "spring", "spring boot", "backend"],
      answer: "Nihal has extensive hands-on expertise in **Java and Spring Boot**:\n- Developed enterprise REST APIs following clean MVC and layered architecture principles.\n- Implemented Spring Data JPA and Hibernate for reliable object-relational mapping to MySQL.\n- Configured authentication and role-based authorization.\n- Wrote optimized database queries, connection pooling, and transactional business logic across systems like **Smart_CampusOS** and **HRMS**.",
      action: { type: "navigate", target: "projects", label: "See Java Projects" }
    },
    {
      keywords: ["jarvis", "jarvis-x", "desktop ai", "ai assistant"],
      answer: "**JARVIS-X** is an intelligent Desktop AI Assistant developed by Nihal combining Python/Java system hooks with AI reasoning.\nKey capabilities:\n- Voice and natural language desktop commands.\n- Hands-free OS automation (opening software, controlling settings, window management).\n- Live telemetry monitoring (CPU, RAM, system health).\n- Integrated LLM reasoning for instant contextual answers.",
      action: { type: "navigate", target: "projects", label: "Inspect JARVIS-X" }
    },
    {
      keywords: ["hrms", "human resource"],
      answer: "**HRMS** is an enterprise Human Resource Management System built by Nihal to manage the full employee lifecycle:\n- Centralized employee directory and departmental structure.\n- Automated leave applications and supervisor sign-offs.\n- Payroll computation engine calculating allowances, deductions, and pay slips.\n- Monthly timesheet summaries and attendance tracking.",
      action: { type: "navigate", target: "projects", label: "View HRMS" }
    },
    {
      keywords: ["education", "degree", "college", "gpa", "btech", "school"],
      answer: "Nihal's verified educational background:\n1. **B.Tech in Information Technology** (2021 – 2025) from TGPCET, Nagpur with a **GPA of 7.03 / 10.0**.\n2. **12th Grade (Science Stream)** (2019 – 2021) from St. Paul Junior College (71.67%).\n3. **10th Grade** (2019) from Somalwar High School (60.00%).",
      action: { type: "navigate", target: "education", label: "View Education Timeline" }
    },
    {
      keywords: ["contact", "email", "phone", "hire", "available", "location", "reach"],
      answer: "Nihal is currently based in **Nagpur, Maharashtra, India** and is open for **Software Developer / Full-Stack / Java Developer** roles:\n- **Email**: nihaldharpure@gmail.com\n- **Phone**: +91 8854916769\n- **LinkedIn**: https://www.linkedin.com/in/nihaldharpure/\n- **GitHub**: https://github.com/nihaldharpure-sketch\n\nYou can also send a direct message through the Contact section or download his CV!",
      action: { type: "navigate", target: "contact", label: "Go to Contact Form" }
    },
    {
      keywords: ["resume", "cv", "download resume"],
      answer: "You can download Nihal Dharpure's full resume directly via Google Drive or inspect the interactive CV view right on this page.",
      action: { type: "download", target: "https://drive.google.com/file/d/1F9whrGLO-qsJ5Y6m0kTwd1hRa4UxbT7R/view?usp=sharing", label: "Download Resume (PDF)" }
    }
  ]
};
