# Nihal Dharpure — AI-Powered Developer Portfolio

> **Production-Quality Futuristic Developer Portfolio & AI Recruiter Assistant**  
> *Role:* Software Developer | Java & Full-Stack Development | AI Enthusiast  
> *Stack:* React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons, Canvas 60FPS Neural Mesh

---

## 🌌 Visual Identity & Theme

- **Theme**: *Midnight AI* (Deep space navy `#020617`, Obsidian `#030712`, Electric Cyan `#00f2fe`, and Neon Violet `#8b5cf6`).
- **Glassmorphism**: Layered backdrop blurs with subtle neon glowing borders and soft gradients.
- **Hero Section**:
  - Live rotating typewriter role headlines (`> Spring Boot & REST Architect`, `> Full-Stack Java Developer`, etc.).
  - 3D Interactive Holographic AI Orb with orbiting cyber rings, energy pulsar, and mouse tilt physics.
  - Interactive Canvas 60FPS particle neural mesh that responds to mouse velocity.
- **Accessibility**:
  - Full Light / Dark mode toggle with persistent `localStorage` preference and zero-flash inline script.
  - Automatic `prefers-reduced-motion` compliance.
  - High-contrast typography and semantic HTML5 hierarchy.

---

## 🚀 Key Sections & Architecture

### 1. Hero Section
- Dynamic greeting, status chip (`🟢 Available for Software Engineering Roles`), location badge (*Nagpur, India*).
- Primary CTAs: **View Projects**, **Download Resume**, **Contact Me**.
- Secondary quick links: GitHub, LinkedIn, Direct Email.

### 2. About & Engineering Philosophy
- Verified profile image with animated glowing cyber ring.
- Verified background: B.Tech in Information Technology from **TGPCET** (GPA: 7.03 / 10.0).
- Interactive tabs:
  - **Engineering Philosophy**: Clean architecture, separation of concerns, layered MVC patterns in Spring Boot.
  - **Core Competencies**: Enterprise ERP systems, normalized relational databases in MySQL, and AI automation.
  - **Development Workflow**: Domain & schema modeling, RESTful API contracts, and responsive UI delivery.

### 3. Projects Showcase
- Instant real-time search filtering across title, description, and technologies.
- Category pills: *All*, *Java & Spring Boot*, *Enterprise & Full-Stack*, *AI & Automation*.
- 4 Flagship Projects:
  1. **Smart_CampusOS — College ERP** (Java, Spring Boot, MySQL, Spring Security, REST API, Hibernate).
  2. **HRMS — Human Resource Management System** (Java / Spring Boot & PHP, MySQL, Employee Lifecycle, Payroll Engine).
  3. **JARVIS-X — Desktop AI Control Assistant** (Python, Java Integration, Gemini/OpenAI API, Speech Recognition, OS Automation).
  4. **Task Management System** (Full-Stack Kanban & Agile Tracker, MySQL, Drag & Drop, Priority Engine).
- **Interactive Project Architecture Modal**: Deep dive with system architecture blueprints, key implementation features, and engineering challenges solved.
- **Academic & Web Archive**: Toggleable cards for Doctor Appointment System, Education Platform, FarmTech, and Weather App.

### 4. Developer Capabilities (Skills)
- Categorized interactive tabs:
  - **Backend**: Java (SE/EE, Collections, Multithreading), Spring Boot, PHP, CakePHP, Hibernate/JPA, RESTful Web Services.
  - **Frontend**: HTML5, CSS3, JavaScript (ES6+), Bootstrap 5, React & Vite, Tailwind CSS.
  - **Database**: MySQL schema design, query optimization, indexing, ACID transactions.
  - **Tools**: Git, GitHub, Postman, VS Code, Eclipse IDE, IntelliJ IDEA.
  - **AI & Automation**: Gemini API integrations, Prompt Engineering, Desktop automation scripts.
- *Strictly avoids fabricated skill percentages* — displays verified proficiency badges and concrete engineering concepts.

### 5. Timeline & Certifications
- **Academic Milestones**:
  - *2021 – 2025*: B.Tech in Information Technology — TGPCET (GPA: 7.03 / 10.0).
  - *2019 – 2021*: Higher Secondary (12th Grade) — St. Paul Junior College (71.67%).
  - *2019*: Secondary School (10th Grade) — Somalwar High School (60.00%).
- **Industry Certifications**: Full-Stack Java Enterprise Development, Modern Web Development, Relational Database Design.

### 6. Interactive Contact & Resume
- Contact form with real-time input validation, error alerts, and transmission confirmation.
- One-click **Copy Email** button with instant visual feedback.
- Direct phone dialer and location card.
- **Curriculum Vitae Viewer**: Full interactive modal with summary, projects, education, print-to-PDF, and Google Drive download links.

### 7. NEXUS-AI — Floating Recruiter Assistant
- Always-accessible floating widget in the bottom-right corner with a pulsing AI core.
- **Verified Knowledge Base Mode**: Instant, context-aware answers about Nihal's skills, projects, GPA, and contact details without exposing any backend secrets.
- **Interactive Action Buttons**: Directly inside chat replies to navigate to sections (*e.g., "View Smart_CampusOS"*, *"Open Contact Form"*).
- **Optional Live Gemini Model Integration**: Allows evaluators/recruiters to securely input their own Gemini API key into temporary browser session storage to test multi-turn generative conversation.

---

## 🛠️ Installation & Local Development

### Prerequisites
- Node.js `v18.0.0` or higher (tested with `v20.12.2`)
- npm `v9.0.0` or higher (tested with `10.5.0`)

### 1. Clone or Open Workspace
```bash
cd "New_Website"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The portfolio will be live at `http://localhost:5173/`.

### 4. Build for Production
```bash
npm run build
```
Creates an optimized, production-ready build in the `dist/` directory.

### 5. Preview Production Bundle Locally
```bash
npm run preview
```

---

## 🚢 Deployment Instructions

### Option 1: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Framework preset will automatically detect **Vite**. Build command: `npm run build`, Output directory: `dist`.

### Option 2: Netlify
1. Connect repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Set redirect rules for SPA in `public/_redirects`: `/* /index.html 200`.

### Option 3: GitHub Pages
1. In `vite.config.js`, set `base: '/<repository-name>/'`.
2. Run `npm run build`.
3. Deploy the contents of `dist/` to the `gh-pages` branch.

### Option 4: Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase init hosting`.
3. Set public directory to `dist` and configure as a single-page app (`Yes`).
4. Run `npm run build && firebase deploy --only hosting`.

---

## 📁 Project Structure

```
New_Website/
├── dist/                      # Production build output
├── public/                    # Static public assets
│   ├── image/                 # Project screenshots and avatar
│   ├── 404.html               # Custom 404 cyberpunk fallback page
│   └── favicon.svg            # Hexagonal AI SVG favicon
├── src/
│   ├── components/
│   │   ├── About.jsx          # Profile, stats, philosophy tabs
│   │   ├── Contact.jsx        # Contact form with validation & social links
│   │   ├── Footer.jsx         # Back-to-top, sitemap, copyright
│   │   ├── Hero.jsx           # Cinematic hero section with CTAs
│   │   ├── HeroOrb.jsx        # 3D holographic AI orb component
│   │   ├── Navbar.jsx         # Glassmorphic header & theme toggle
│   │   ├── ParticleNetwork.jsx# 60FPS interactive canvas neural mesh
│   │   ├── ProjectModal.jsx   # Architectural deep-dive modal
│   │   ├── Projects.jsx       # Searchable, filterable project showcase
│   │   ├── RecruiterAI.jsx    # Floating AI recruiter assistant
│   │   ├── ResumeModal.jsx    # Formatted CV viewer & print trigger
│   │   ├── Skills.jsx         # Categorized tech capabilities
│   │   └── Timeline.jsx       # Academic education & certification milestones
│   ├── data/
│   │   └── portfolioData.js   # Central verified dataset & QA knowledge base
│   ├── App.jsx                # Main application orchestrator
│   ├── index.css              # Design tokens, themes, and glassmorphism styles
│   └── main.jsx               # React entrypoint
├── legacy_backup/             # Safe backup of previous legacy static files
├── index.html                 # HTML template with SEO & anti-flash theme script
├── package.json               # Dependencies and build scripts
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Midnight AI theme color tokens & animations
└── vite.config.js             # Vite configuration
```

---

## 🔒 Security & Privacy Notice
- No secret API keys or credentials are exposed in the frontend source code.
- All recruiter assistant responses use an in-memory verified knowledge dataset by default.
- Any optional Gemini API key entered by an evaluator is saved exclusively in the client's temporary `sessionStorage` and never persisted or shared.
