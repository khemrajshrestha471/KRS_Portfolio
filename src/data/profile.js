// Single source of truth for all portfolio content.
// Edit text here — every page reads from this file.
// Translatable text is written as { en: "…", de: "…" }; plain strings are
// shown as-is in both languages (names, tech terms, links).

import IMG_PERF from "../assets/performance-tracker.png";
import IMG_DOC from "../assets/document-classification.jpg";
import IMG_NOTE from "../assets/note-taking.jpg";
import IMG_LNN from "../assets/audio-classification.png";
import IMG_MERO from "../assets/meroSpace.png";
import IMG_PROCTOR from "../assets/proctoring.jpg";
import IMG_FIFA from "../assets/fifa.jpg";
import IMG_NPM from "../assets/npm.jpg";
import IMG_TCIOE from "../assets/thapathali.jpg";
import IMG_TRAVEL from "../assets/photo-de-web.jpg";
import CERT_FAGOON from "../assets/cert-fagoon-ai.jpg";
import CERT_FAGOON_THUMB from "../assets/cert-fagoon-ai-thumb.jpg";
import CERT_FUSE from "../assets/cert-fusemachines.jpg";
import CERT_FUSE_THUMB from "../assets/cert-fusemachines-thumb.jpg";
import CERT_IOE from "../assets/cert-ioe-thapathali.jpg";
import CERT_IOE_THUMB from "../assets/cert-ioe-thapathali-thumb.jpg";

const KIT = { en: "Karlsruhe Institute of Technology (KIT)", de: "Karlsruher Institut für Technologie (KIT)" };
const KARLSRUHE = { en: "Karlsruhe, Germany", de: "Karlsruhe, Deutschland" };

export const profile = {
  name: "Khem Raj Shrestha",
  firstName: "Khem Raj",
  lastName: "Shrestha",
  location: KARLSRUHE,
  origin: "Kathmandu, Nepal",
  email: "contact@khemrajshrestha.com.np",
  phone: "+49 1522 4719123",
  phoneE164: "4915224719123",
  quote: {
    en: "Smart-worker and self-motivated individual dedicated towards achieving the best-quality outcomes.",
    de: "Effizient, eigenmotiviert und mit dem Anspruch, Ergebnisse von bester Qualität zu liefern.",
  },
  roles: {
    en: ["M.Sc. CS Student @ KIT", "Software Engineer", "Mentor", "Registered Computer Engineer", "AI/ML Explorer"],
    de: ["M.Sc.-Student am KIT", "Software Engineer", "Mentor", "Registered Computer Engineer", "KI/ML-Enthusiast"],
  },
  intro: {
    en: "I build reliable, well-engineered software — from full-stack web platforms to production ML systems. Currently pursuing my Master's in Computer Science at the Karlsruhe Institute of Technology and working as a student assistant (HiWi) in the Modelling for Continuous Software Engineering (MCSE) group.",
    de: "Ich entwickle zuverlässige, sauber konstruierte Software — von Full-Stack-Webplattformen bis zu produktiven ML-Systemen. Derzeit studiere ich Informatik (M.Sc.) am Karlsruher Institut für Technologie und arbeite als studentische Hilfskraft (HiWi) in der Gruppe Modelling for Continuous Software Engineering (MCSE).",
  },
  bio: {
    en: [
      "I'm a Computer Engineer from Nepal, now based in Karlsruhe, Germany, where I'm pursuing an M.Sc. in Computer Science at the Karlsruhe Institute of Technology (KIT) — one of Germany's leading technical universities.",
      "Alongside my studies, I work as a student assistant (HiWi) in the Modelling for Continuous Software Engineering (MCSE) group at KIT, where I contribute to research-driven software engineering work.",
      "Before moving to Germany, I spent several months shipping production software in Kathmandu — building AI-powered SaaS at Fusemachines, secure API platforms at Fagoon AI, and rebuilding my campus's public website with Next.js. I'm a registered Computer Engineer with the Nepal Engineering Council.",
      "I care about clean architecture, measurable performance, and software that's pleasant to use. Outside of code, I love building communities — as a Microsoft Gold Student Ambassador, AWS Cloud Club representative, and tech-club coordinator, I've reached well over a thousand fellow students. And when I'm away from the keyboard, I'm usually travelling — seven countries and counting.",
    ],
    de: [
      "Ich bin Computer Engineer aus Nepal und lebe heute in Karlsruhe, wo ich am Karlsruher Institut für Technologie (KIT) — einer der führenden technischen Universitäten Deutschlands — meinen Master in Informatik mache.",
      "Neben dem Studium arbeite ich als studentische Hilfskraft (HiWi) in der Gruppe Modelling for Continuous Software Engineering (MCSE) am KIT und trage dort zu forschungsnaher Softwareentwicklung bei.",
      "Vor meinem Umzug nach Deutschland habe ich mehrere Monate lang produktive Software in Kathmandu entwickelt — KI-gestützte SaaS bei Fusemachines, sichere API-Plattformen bei Fagoon AI und die Neuentwicklung der Website meines Campus mit Next.js. Beim Nepal Engineering Council bin ich als Computer Engineer registriert.",
      "Mir sind saubere Architektur, messbare Performance und angenehm nutzbare Software wichtig. Abseits des Codes baue ich gern Communities auf — als Microsoft Gold Student Ambassador, Vertreter des AWS Cloud Club und Koordinator eines Tech-Clubs habe ich weit über tausend Studierende erreicht. Und wenn ich nicht an der Tastatur sitze, bin ich meist auf Reisen — sieben Länder und es werden mehr.",
    ],
  },
};

export const now = [
  {
    icon: "school",
    label: { en: "Studying", de: "Studium" },
    title: { en: "M.Sc. Computer Science", de: "M.Sc. Informatik" },
    detail: {
      en: "Karlsruhe Institute of Technology (KIT) · since WS 2025/26",
      de: "Karlsruher Institut für Technologie (KIT) · seit WS 2025/26",
    },
  },
  {
    icon: "research",
    label: { en: "Working", de: "Tätigkeit" },
    title: { en: "Student Assistant (HiWi)", de: "Studentische Hilfskraft (HiWi)" },
    detail: {
      en: "Modelling for Continuous Software Engineering (MCSE), KIT · since Mar 2026",
      de: "Modelling for Continuous Software Engineering (MCSE), KIT · seit März 2026",
    },
  },
  {
    icon: "badge",
    label: { en: "Licensed", de: "Zulassung" },
    title: "Registered Computer Engineer",
    detail: "Nepal Engineering Council",
  },
  {
    icon: "location",
    label: { en: "Based in", de: "Wohnort" },
    title: KARLSRUHE,
    detail: { en: "Originally from Kathmandu, Nepal", de: "Ursprünglich aus Kathmandu, Nepal" },
  },
];

export const stats = [
  { value: 5, suffix: "+", label: { en: "Years building software", de: "Jahre Softwareentwicklung" } },
  { value: 15, suffix: "+", label: { en: "Projects shipped", de: "Umgesetzte Projekte" } },
  { value: 1500, suffix: "+", label: { en: "Students reached in communities", de: "Erreichte Studierende in Communities" } },
  { value: 300, suffix: "+", label: { en: "Weekly npm downloads", de: "npm-Downloads pro Woche" } },
];

export const experience = [
  {
    company: KIT,
    role: { en: "Student Assistant (HiWi)", de: "Studentische Hilfskraft (HiWi)" },
    team: "Modelling for Continuous Software Engineering (MCSE)",
    location: KARLSRUHE,
    period: { en: "Mar 2026 — Present", de: "März 2026 — heute" },
    current: true,
    type: { en: "Developer", de: "Entwicklung" },
    points: {
      en: [
        "Supporting research and development in the MCSE group on modelling and continuous software engineering,",
        "Contributing to research software, tooling and experiments alongside doctoral researchers,",
        "Combining industry engineering experience with an academic research environment.",
      ],
      de: [
        "Unterstützung von Forschung und Entwicklung in der MCSE-Gruppe zu Modellierung und Continuous Software Engineering,",
        "Mitarbeit an Forschungssoftware, Tools und Experimenten gemeinsam mit Doktorandinnen und Doktoranden,",
        "Verbindung von Praxiserfahrung aus der Industrie mit einem akademischen Forschungsumfeld.",
      ],
    },
    tags: [{ en: "Research", de: "Forschung" }, "Software Engineering", { en: "Modelling", de: "Modellierung" }],
  },
  {
    company: "Fagoon AI Pvt. Ltd.",
    role: "Software Engineer",
    location: "Lalitpur, Nepal",
    period: { en: "Jun 2025 — Sep 2025", de: "Juni 2025 — Sept. 2025" },
    type: { en: "Full-time", de: "Vollzeit" },
    points: {
      en: [
        "Developed reusable API endpoints using Postman and implemented proxy origin checks for enhanced security,",
        "Worked on API integration, conditional component rendering, Role-Based Access Control (RBAC) and contributed to AI agent workflows,",
        "Optimized MongoDB performance by implementing indexing and reducing query response time using Atlas Monitoring.",
      ],
      de: [
        "Entwicklung wiederverwendbarer API-Endpunkte mit Postman und Umsetzung von Proxy-Origin-Prüfungen für mehr Sicherheit,",
        "Arbeit an API-Integration, bedingtem Rendering von Komponenten und rollenbasierter Zugriffskontrolle (RBAC) sowie Mitwirkung an KI-Agenten-Workflows,",
        "Optimierung der MongoDB-Performance durch Indizierung und kürzere Antwortzeiten von Abfragen mithilfe von Atlas Monitoring.",
      ],
    },
    tags: ["APIs", "RBAC", { en: "AI Agents", de: "KI-Agenten" }, "MongoDB"],
    certificate: {
      title: { en: "Experience Certificate", de: "Arbeitszeugnis" },
      issued: { en: "6 Oct 2025", de: "6. Okt. 2025" },
      image: CERT_FAGOON,
      thumb: CERT_FAGOON_THUMB,
      file: "Khem_Raj_Shrestha_Experience_Certificate_Fagoon_AI.jpg",
    },
  },
  {
    company: "Fusemachines Nepal Pvt. Ltd.",
    role: { en: "Software Engineer (SaaS with AI) — Intern", de: "Software Engineer (SaaS mit KI) — Praktikum" },
    location: "Kathmandu, Nepal",
    period: { en: "Dec 2024 — Mar 2025", de: "Dez. 2024 — März 2025" },
    type: { en: "Internship", de: "Praktikum" },
    points: {
      en: [
        "Updated the proctoring system, developed audio and video ML models, refactored frontend code and applied knowledge distillation,",
        "Deployed a dockerized ML model, annotated and augmented 1000+ samples for object detection and integrated it with a Java backend,",
        "Worked with GPUs, AWS SQS and Celery for parallel processing; load-tested the system to handle 500+ concurrent users.",
      ],
      de: [
        "Weiterentwicklung des Proctoring-Systems, Entwicklung von Audio- und Video-ML-Modellen, Refactoring des Frontends und Einsatz von Knowledge Distillation,",
        "Deployment eines containerisierten ML-Modells, Annotation und Augmentierung von über 1000 Datensätzen für die Objekterkennung sowie Integration in ein Java-Backend,",
        "Arbeit mit GPUs, AWS SQS und Celery für parallele Verarbeitung; Lasttests des Systems für über 500 gleichzeitige Nutzer.",
      ],
    },
    tags: ["ML", "Docker", "AWS SQS", "Celery", "GPUs"],
    certificate: {
      title: { en: "Internship Certificate", de: "Praktikumsbescheinigung" },
      issued: { en: "1 Apr 2025", de: "1. Apr. 2025" },
      image: CERT_FUSE,
      thumb: CERT_FUSE_THUMB,
      file: "Khem_Raj_Shrestha_Internship_Certificate_Fusemachines.jpg",
    },
  },
  {
    company: "Institute of Engineering, Thapathali Campus",
    role: "Frontend Web Developer",
    location: "Kathmandu, Nepal",
    period: { en: "May 2023 — Sep 2024", de: "Mai 2023 — Sept. 2024" },
    type: { en: "Part-time", de: "Teilzeit" },
    points: {
      en: [
        "Rebuilt the campus website with Next.js, delivering a user-friendly UI that follows WCAG accessibility guidelines,",
        "Integrated APIs wrapped with middleware and optimized performance on Vercel, reaching a 3-second Time to Interactive,",
        "Achieved 93/100 SEO on Google Lighthouse, wrote unit tests with Jest and managed state with Redux Toolkit.",
      ],
      de: [
        "Neuentwicklung der Campus-Website mit Next.js und einer benutzerfreundlichen Oberfläche nach den WCAG-Richtlinien für Barrierefreiheit,",
        "Integration von APIs mit Middleware und Performance-Optimierung auf Vercel mit einer Time to Interactive von 3 Sekunden,",
        "93/100 SEO-Punkte in Google Lighthouse, Unit-Tests mit Jest und State-Management mit Redux Toolkit.",
      ],
    },
    tags: ["Next.js", "WCAG", "Jest", "Redux"],
    certificate: {
      title: { en: "Letter of Recommendation", de: "Empfehlungsschreiben" },
      issued: { en: "13 Feb 2025", de: "13. Feb. 2025" },
      image: CERT_IOE,
      thumb: CERT_IOE_THUMB,
      file: "Khem_Raj_Shrestha_Recommendation_IOE_Thapathali.jpg",
    },
  },
];

export const education = [
  {
    school: KIT,
    degree: { en: "Master of Science — Computer Science", de: "Master of Science — Informatik" },
    location: KARLSRUHE,
    period: { en: "Oct 2025 — Present", de: "Okt. 2025 — heute" },
    current: true,
    note: { en: "Started Winter Semester 2025/26.", de: "Beginn zum Wintersemester 2025/26." },
  },
  {
    school: "Tribhuvan University, IOE — Thapathali Campus",
    degree: "Bachelor of Computer Engineering",
    location: "Kathmandu, Nepal",
    period: { en: "Mar 2021 — Apr 2025", de: "März 2021 — Apr. 2025" },
    note: {
      en: "238 credit hours · Data Structures & Algorithms, DBMS, Software Engineering, Artificial Intelligence.",
      de: "238 Credit Hours · Datenstrukturen & Algorithmen, Datenbanksysteme, Software Engineering, Künstliche Intelligenz.",
    },
  },
];

export const credentials = [
  {
    title: "Registered Computer Engineer",
    issuer: "Nepal Engineering Council (NEC)",
    detail: {
      en: "Licensed engineer in the Computer Engineering discipline.",
      de: "Zugelassen in der Fachrichtung Computer Engineering.",
    },
  },
];

export const travel = {
  photo: IMG_TRAVEL,
  caption: { en: "Exploring the Alps", de: "Unterwegs in den Alpen" },
  lead: {
    en: "Living abroad has made exploring new places part of who I am. Every country brings new perspectives on people, culture and the way things are built.",
    de: "Das Leben im Ausland hat das Entdecken neuer Orte zu einem Teil von mir gemacht. Jedes Land eröffnet neue Perspektiven auf Menschen, Kultur und die Art, wie Dinge gebaut werden.",
  },
  countries: [
    { code: "IN", name: { en: "India", de: "Indien" } },
    { code: "DE", name: { en: "Germany", de: "Deutschland" }, note: { en: "Home base", de: "Wahlheimat" } },
    { code: "FR", name: { en: "France", de: "Frankreich" } },
    { code: "CH", name: { en: "Switzerland", de: "Schweiz" } },
    { code: "AT", name: { en: "Austria", de: "Österreich" } },
    { code: "NL", name: { en: "Netherlands", de: "Niederlande" } },
    { code: "LU", name: { en: "Luxembourg", de: "Luxemburg" } },
  ],
};

export const leadership = [
  {
    title: "Gold Student Ambassador",
    org: "Microsoft",
    detail: {
      en: "Led 8 events, organized 2 hackathons and built a community with 1000+ reach.",
      de: "8 Events geleitet, 2 Hackathons organisiert und eine Community mit über 1000 Personen Reichweite aufgebaut.",
    },
  },
  {
    title: "Google Cloud Arcade Champion",
    org: "Google Cloud",
    detail: {
      en: "Mastered GCP labs, facilitated 100+ participants and engaged with GCP employees.",
      de: "GCP-Labs gemeistert, über 100 Teilnehmende betreut und mich mit GCP-Mitarbeitenden ausgetauscht.",
    },
  },
  {
    title: { en: "Coordinator", de: "Koordinator" },
    org: "TENSOR, IOE Thapathali",
    detail: {
      en: "Organized a campus tech fest in collaboration with 3 IT companies.",
      de: "Ein Tech-Fest am Campus in Zusammenarbeit mit 3 IT-Unternehmen organisiert.",
    },
  },
  {
    title: { en: "College Representative", de: "Hochschulvertreter" },
    org: "AWS Cloud Club",
    detail: {
      en: "Taught cloud fundamentals to 250+ students through hands-on workshops.",
      de: "Cloud-Grundlagen in praxisnahen Workshops an über 250 Studierende vermittelt.",
    },
  },
];

export const skills = [
  {
    group: { en: "Languages", de: "Programmiersprachen" },
    items: ["TypeScript", "JavaScript", "Python", "C / C++", "SQL", "PHP", "HTML5", "CSS3"],
  },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "Express", "Redux", "Django", "Tailwind", "WebSocket", "Firebase", "shadcn/ui", "MLflow", "Figma", "jQuery"],
  },
  {
    group: { en: "Data", de: "Daten" },
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "DBeaver"],
  },
  {
    group: "DevOps & Tools",
    items: ["Docker", "GitHub Actions", "CI/CD", "AWS SQS", "Celery", "Prometheus", "Jest", "Node", "Postman", "Optuna", "Hadoop", "Vercel"],
  },
  {
    group: { en: "Platforms", de: "Plattformen" },
    items: ["AWS", "Azure", "Google Cloud", "Cloudflare", "Linux", "Windows", { en: "Virtual Machine", de: "Virtuelle Maschinen" }],
  },
];

export const marquee = [
  "React", "Next.js", "TypeScript", "Python", "Docker", "PostgreSQL", "MongoDB",
  "AWS", "Azure", "Redis", "Celery", "Prometheus", "Jest", "Tailwind", "MLflow", "Express",
];

export const services = [
  {
    title: { en: "Full-Stack Engineering", de: "Full-Stack-Entwicklung" },
    detail: {
      en: "Responsive, accessible web apps with Next.js, React and Express — secure APIs, clean data models, solid tests.",
      de: "Responsive, barrierefreie Web-Apps mit Next.js, React und Express — sichere APIs, saubere Datenmodelle, solide Tests.",
    },
  },
  {
    title: { en: "Machine Learning Systems", de: "Machine-Learning-Systeme" },
    detail: {
      en: "From data preprocessing and model training to fine-tuning, distillation and dockerized deployment.",
      de: "Von Datenaufbereitung und Modelltraining bis zu Fine-Tuning, Distillation und containerisiertem Deployment.",
    },
  },
  {
    title: "DevOps & Performance",
    detail: {
      en: "CI/CD pipelines, containerization, monitoring with Prometheus, and measurable performance optimization.",
      de: "CI/CD-Pipelines, Containerisierung, Monitoring mit Prometheus und messbare Performance-Optimierung.",
    },
  },
];

// Filter ids double as category ids on projects; labels come from ui.js ("proj.cat.<id>").
export const projectFilters = ["All", "Web", "AI / ML", "Open Source"];

export const projects = [
  {
    slug: "docuscan",
    title: "DocuScan",
    subtitle: { en: "Document classification with OCR", de: "Dokumentklassifikation mit OCR" },
    category: ["AI / ML", "Web"],
    image: IMG_DOC,
    featured: true,
    year: "2025",
    stack: ["Next.js", "Python", "ResNet18", "Azure Vision"],
    metric: { en: "94% test accuracy", de: "94 % Testgenauigkeit" },
    description: {
      en: "Full-stack document classification and text-extraction system. Fine-tuned ResNet18 to 94% test accuracy, used Azure Vision OCR for text extraction, and built an annotation tool for boundary adjustment and text editing.",
      de: "Full-Stack-System zur Dokumentklassifikation und Textextraktion. ResNet18 per Fine-Tuning auf 94 % Testgenauigkeit gebracht, Azure Vision OCR zur Textextraktion eingesetzt und ein Annotationstool zur Anpassung von Begrenzungen und zur Textbearbeitung entwickelt.",
    },
    github: "https://github.com/khemrajshrestha471/Documents-Classify-GlobalIME",
    live: "https://youtu.be/ScX2yj_w05k",
  },
  {
    slug: "lnn",
    title: "Liquid Neural Network",
    subtitle: { en: "Audio classification on the edge", de: "Audioklassifikation auf Edge-Geräten" },
    category: ["AI / ML"],
    image: IMG_LNN,
    featured: true,
    year: "2025",
    stack: ["Python", "Deep Learning", "Streamlit"],
    metric: { en: "89.15% acc · 7,832 params", de: "89,15 % Genauigkeit · 7.832 Parameter" },
    description: {
      en: "A Liquid Neural Network for audio classification reaching 89.15% accuracy on UrbanSound8K with only 7,832 parameters and a 68.48 KB memory footprint — ideal for edge devices.",
      de: "Ein Liquid Neural Network zur Audioklassifikation, das auf UrbanSound8K 89,15 % Genauigkeit erreicht — mit nur 7.832 Parametern und 68,48 KB Speicherbedarf, ideal für Edge-Geräte.",
    },
    github: "https://github.com/khemrajshrestha471/Liquid-Neural-Network",
    live: "https://liquid-neural-network-audio-classification.streamlit.app/",
  },
  {
    slug: "fusenirikshak",
    title: "FuseNirikshak",
    subtitle: { en: "In-browser exam proctoring", de: "Prüfungsaufsicht im Browser" },
    category: ["AI / ML", "Web"],
    image: IMG_PROCTOR,
    featured: true,
    year: "2024",
    stack: ["React", "Python", "Computer Vision"],
    metric: { en: "Real-time multi-model", de: "Echtzeit, mehrere Modelle" },
    description: {
      en: "Multi-model online proctoring system that detects suspicious activity live, issues real-time warnings, performs speaker diarization and generates PDF reports, with an admin panel for logs and exam setup.",
      de: "Multimodales Online-Proctoring-System, das verdächtige Aktivitäten live erkennt, Warnungen in Echtzeit ausgibt, Sprecherdiarisierung durchführt und PDF-Berichte erstellt — mit Admin-Panel für Protokolle und Prüfungsverwaltung.",
    },
    github: "https://github.com/khemrajshrestha471/Inbrowser-Proctoring",
    live: "https://youtu.be/Gxkk5lmqVA0",
  },
  {
    slug: "performance-tracker",
    title: "Performance Tracker",
    subtitle: { en: "Employee performance platform", de: "Plattform für Mitarbeiterleistung" },
    category: ["Web"],
    image: IMG_PERF,
    year: "2025",
    stack: ["Full-Stack", "Vercel"],
    metric: { en: "Live on Vercel", de: "Live auf Vercel" },
    description: {
      en: "A web application for tracking and reviewing employee performance, deployed on Vercel.",
      de: "Eine Webanwendung zur Erfassung und Bewertung von Mitarbeiterleistung, bereitgestellt auf Vercel.",
    },
    github: "https://github.com/khemrajshrestha471/performance-tracker",
    live: "https://perftracker.vercel.app/",
  },
  {
    slug: "notex",
    title: "NoteX",
    subtitle: { en: "Secure note-taking app", de: "Sichere Notiz-App" },
    category: ["Web"],
    image: IMG_NOTE,
    year: "2025",
    stack: ["Next.js", "Express", "PostgreSQL", "Docker"],
    metric: { en: "OTP + JWT auth", de: "OTP- + JWT-Authentifizierung" },
    description: {
      en: "Dockerized, responsive full-stack note-taking app with OTP verification, JWT authentication, a normalized PostgreSQL schema and query-based sorting. Secured APIs with middleware and unit-tested with Jest.",
      de: "Containerisierte, responsive Full-Stack-Notiz-App mit OTP-Verifizierung, JWT-Authentifizierung, normalisiertem PostgreSQL-Schema und Sortierung nach Suchanfragen. APIs mit Middleware abgesichert und mit Jest getestet.",
    },
    github: "https://github.com/khemrajshrestha471/Coding-Assignment-Leapfrog",
    live: "http://notex.khemrajshrestha.com.np/",
  },
  {
    slug: "merospace",
    title: "meroSpace",
    subtitle: { en: "Rent finder portal", de: "Portal zur Zimmersuche" },
    category: ["Web"],
    image: IMG_MERO,
    year: "2024",
    stack: ["Next.js", "Express", "Cloudinary"],
    metric: { en: "86/100 Lighthouse SEO", de: "86/100 Lighthouse-SEO" },
    description: {
      en: "Full-stack rent finder connecting room uploaders and seekers, with an admin panel, Cloudinary file storage and Vercel deployment.",
      de: "Full-Stack-Plattform zur Zimmersuche, die Anbieter und Suchende verbindet — mit Admin-Panel, Cloudinary-Dateispeicher und Deployment auf Vercel.",
    },
    github: "https://github.com/khemrajshrestha471/meroSpace-frontend-deployment",
    live: "https://mero-space.vercel.app/",
  },
  {
    slug: "npm-package",
    title: "Nepal Address Selector",
    subtitle: { en: "Published npm package", de: "Veröffentlichtes npm-Paket" },
    category: ["Open Source", "Web"],
    image: IMG_NPM,
    year: "2024",
    stack: ["React", "npm"],
    metric: { en: "300+ weekly downloads", de: "300+ Downloads pro Woche" },
    description: {
      en: "React package for cascading selection of Province, District and Municipality/VDC based on country.",
      de: "React-Paket zur kaskadierenden Auswahl von Provinz, Distrikt und Gemeinde/VDC je nach Land.",
    },
    github: "https://github.com/khemrajshrestha471/country-province-district-munvdc",
    live: "https://conditional-selection-demo-i15v8bth5-khemraj-shresthas-projects.vercel.app/",
  },
  {
    slug: "tcioe",
    title: { en: "Thapathali Campus Website", de: "Website des Thapathali Campus" },
    subtitle: { en: "Official campus website", de: "Offizielle Campus-Website" },
    category: ["Web", "Open Source"],
    image: IMG_TCIOE,
    year: "2024",
    stack: ["Next.js", "Jest", "Redux"],
    metric: { en: "93/100 Lighthouse SEO", de: "93/100 Lighthouse-SEO" },
    description: {
      en: "Rebuilt the official IOE Thapathali Campus website — accessible (WCAG), fast (3s TTI) and well-tested.",
      de: "Neuentwicklung der offiziellen Website des IOE Thapathali Campus — barrierefrei (WCAG), schnell (3 s TTI) und gut getestet.",
    },
    github: "https://github.com/Strange18/tcioe-node",
    live: "https://tcioe.edu.np/",
  },
  {
    slug: "fifa",
    title: "FIFA World Cup Analyzer",
    subtitle: { en: "Interactive data analysis", de: "Interaktive Datenanalyse" },
    category: ["AI / ML"],
    image: IMG_FIFA,
    year: "2023",
    stack: ["Python", { en: "Data Analysis", de: "Datenanalyse" }, "Streamlit"],
    metric: "Data Storytelling",
    description: {
      en: "Interactive Streamlit app for exploring and visualizing historical FIFA World Cup data.",
      de: "Interaktive Streamlit-App zum Erkunden und Visualisieren historischer Daten der FIFA-Weltmeisterschaften.",
    },
    github: "https://github.com/khemrajshrestha471/FIFA_WorldCup_Analyzer",
    live: "https://fifa-worldcup-analyzer.streamlit.app/",
  },
];

export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/khemrajshrestha471" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/khemrajshrestha471/" },
  { name: "LeetCode", icon: "leetcode", url: "https://leetcode.com/khemrajshrestha471/" },
  { name: "X", icon: "x", url: "https://twitter.com/khemrajstha471" },
  { name: "Medium", icon: "medium", url: "https://medium.com/@khemrajshrestha471" },
  { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/khem404x.dev___/" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/khemrajshrestha471" },
  { name: "Discord", icon: "discord", url: "https://discord.com/invite/FGnHhh9ycC" },
];

export const externalLinks = [
  { name: "Blog", url: "http://blog.khemrajshrestha.com.np/" },
  { name: { en: "Activities", de: "Aktivitäten" }, url: "http://activity.khemrajshrestha.com.np/" },
  { name: { en: "Certificates", de: "Zertifikate" }, url: "https://certificate.khemrajshrestha.com.np/" },
];

// Labels come from ui.js ("nav.<key>").
export const navLinks = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/experience", key: "experience" },
  { to: "/projects", key: "projects" },
  { to: "/contact", key: "contact" },
];
