// Single source of truth for all portfolio content.
// Edit text here — every page reads from this file.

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

export const profile = {
  name: "Khem Raj Shrestha",
  firstName: "Khem Raj",
  lastName: "Shrestha",
  headline: "Software Engineer · M.Sc. Computer Science @ KIT",
  location: "Karlsruhe, Germany",
  origin: "Kathmandu, Nepal",
  email: "contact@khemrajshrestha.com.np",
  phone: "+49 1522 4719123",
  phoneE164: "4915224719123",
  quote:
    "Smart-worker and self-motivated individual dedicated towards achieving the best-quality outcomes.",
  roles: [
    "Software Engineer",
    "M.Sc. CS Student @ KIT",
    "HiWi @ MCSE",
    "Registered Computer Engineer",
    "AI/ML Explorer",
  ],
  intro:
    "I build reliable, well-engineered software — from full-stack web platforms to production ML systems. Currently pursuing my Master's in Computer Science at the Karlsruhe Institute of Technology and working as a student assistant (HiWi) in the Modelling for Continuous Software Engineering (MCSE) group.",
  bio: [
    "I'm a Computer Engineer from Nepal, now based in Karlsruhe, Germany, where I'm pursuing an M.Sc. in Computer Science at the Karlsruhe Institute of Technology (KIT) — one of Germany's leading technical universities.",
    "Alongside my studies, I work as a student assistant (HiWi) in the Modelling for Continuous Software Engineering (MCSE) group at KIT, where I contribute to research-driven software engineering work.",
    "Before moving to Germany, I spent several months shipping production software in Kathmandu — building AI-powered SaaS at Fusemachines, secure API platforms at Fagoon AI, and rebuilding my campus's public website with Next.js. I'm a registered Computer Engineer with the Nepal Engineering Council.",
    "I care about clean architecture, measurable performance, and software that's pleasant to use. Outside of code, I love building communities — as a Microsoft Gold Student Ambassador, AWS Cloud Club representative, and tech-club coordinator, I've reached well over a thousand fellow students. And when I'm away from the keyboard, I'm usually travelling — seven countries and counting.",
  ],
};

export const now = [
  {
    icon: "school",
    label: "Studying",
    title: "M.Sc. Computer Science",
    detail: "Karlsruhe Institute of Technology (KIT) · since WS 2025/26",
  },
  {
    icon: "research",
    label: "Working",
    title: "Student Assistant (HiWi)",
    detail: "Modelling for Continuous Software Engineering (MCSE), KIT · since Mar 2026",
  },
  {
    icon: "badge",
    label: "Licensed",
    title: "Registered Computer Engineer",
    detail: "Nepal Engineering Council",
  },
  {
    icon: "location",
    label: "Based in",
    title: "Karlsruhe, Germany",
    detail: "Originally from Kathmandu, Nepal",
  },
];

export const stats = [
  { value: 5, suffix: "+", label: "Years building software" },
  { value: 15, suffix: "+", label: "Projects shipped" },
  { value: 1500, suffix: "+", label: "Students reached in communities" },
  { value: 300, suffix: "+", label: "Weekly npm downloads" },
];

export const experience = [
  {
    company: "Karlsruhe Institute of Technology (KIT)",
    role: "Student Assistant (HiWi)",
    team: "Modelling for Continuous Software Engineering (MCSE)",
    location: "Karlsruhe, Germany",
    period: "Mar 2026 — Present",
    current: true,
    type: "Developer",
    points: [
      "Supporting research and development in the MCSE group on modelling and continuous software engineering,",
      "Contributing to research software, tooling and experiments alongside doctoral researchers,",
      "Combining industry engineering experience with an academic research environment.",
    ],
    tags: ["Research", "Software Engineering", "Modelling"],
  },
  {
    company: "Fagoon AI Pvt. Ltd.",
    role: "Software Engineer",
    location: "Lalitpur, Nepal",
    period: "Jun 2025 — Sep 2025",
    type: "Full-time",
    points: [
      "Developed reusable API endpoints using Postman and implemented proxy origin checks for enhanced security,",
      "Worked on API integration, conditional component rendering, Role-Based Access Control (RBAC) and contributed to AI agent workflows,",
      "Optimized MongoDB performance by implementing indexing and reducing query response time using Atlas Monitoring.",
    ],
    tags: ["APIs", "RBAC", "AI Agents", "MongoDB"],
    certificate: {
      title: "Experience Certificate",
      issued: "6 Oct 2025",
      image: CERT_FAGOON,
      thumb: CERT_FAGOON_THUMB,
      file: "Khem_Raj_Shrestha_Experience_Certificate_Fagoon_AI.jpg",
    },
  },
  {
    company: "Fusemachines Nepal Pvt. Ltd.",
    role: "Software Engineer (SaaS with AI) — Intern",
    location: "Kathmandu, Nepal",
    period: "Dec 2024 — Mar 2025",
    type: "Internship",
    points: [
      "Updated the proctoring system, developed audio and video ML models, refactored frontend code and applied knowledge distillation,",
      "Deployed a dockerized ML model, annotated and augmented 1000+ samples for object detection and integrated it with a Java backend,",
      "Worked with GPUs, AWS SQS and Celery for parallel processing; load-tested the system to handle 500+ concurrent users.",
    ],
    tags: ["ML", "Docker", "AWS SQS", "Celery", "GPUs"],
    certificate: {
      title: "Internship Certificate",
      issued: "1 Apr 2025",
      image: CERT_FUSE,
      thumb: CERT_FUSE_THUMB,
      file: "Khem_Raj_Shrestha_Internship_Certificate_Fusemachines.jpg",
    },
  },
  {
    company: "Institute of Engineering, Thapathali Campus",
    role: "Frontend Web Developer",
    location: "Kathmandu, Nepal",
    period: "May 2023 — Sep 2024",
    type: "Part-time",
    points: [
      "Rebuilt the campus website with Next.js, delivering a user-friendly UI that follows WCAG accessibility guidelines,",
      "Integrated APIs wrapped with middleware and optimized performance on Vercel, reaching a 3-second Time to Interactive,",
      "Achieved 93/100 SEO on Google Lighthouse, wrote unit tests with Jest and managed state with Redux Toolkit.",
    ],
    tags: ["Next.js", "WCAG", "Jest", "Redux"],
    certificate: {
      title: "Letter of Recommendation",
      issued: "13 Feb 2025",
      image: CERT_IOE,
      thumb: CERT_IOE_THUMB,
      file: "Khem_Raj_Shrestha_Recommendation_IOE_Thapathali.jpg",
    },
  },
];

export const education = [
  {
    school: "Karlsruhe Institute of Technology (KIT)",
    degree: "Master of Science — Computer Science",
    location: "Karlsruhe, Germany",
    period: "Oct 2025 — Present",
    current: true,
    note: "Started Winter Semester 2025/26.",
  },
  {
    school: "Tribhuvan University, IOE — Thapathali Campus",
    degree: "Bachelor of Computer Engineering",
    location: "Kathmandu, Nepal",
    period: "Mar 2021 — Apr 2025",
    note: "238 credit hours · Data Structures & Algorithms, DBMS, Software Engineering, Artificial Intelligence.",
  },
];

export const credentials = [
  {
    title: "Registered Computer Engineer",
    issuer: "Nepal Engineering Council (NEC)",
    detail: "Licensed engineer in the Computer Engineering discipline.",
  },
];

export const travel = {
  photo: IMG_TRAVEL,
  caption: "Exploring the Alps",
  lead:
    "Living abroad has made exploring new places part of who I am. Every country brings new perspectives on people, culture and the way things are built.",
  countries: [
    { code: "IN", name: "India" },
    { code: "DE", name: "Germany", note: "Home base" },
    { code: "FR", name: "France" },
    { code: "CH", name: "Switzerland" },
    { code: "AT", name: "Austria" },
    { code: "NL", name: "Netherlands" },
    { code: "LU", name: "Luxembourg" },
  ],
};

export const leadership = [
  {
    title: "Gold Student Ambassador",
    org: "Microsoft",
    detail: "Led 8 events, organized 2 hackathons and built a community with 1000+ reach.",
  },
  {
    title: "Google Cloud Arcade Champion",
    org: "Google Cloud",
    detail: "Mastered GCP labs, facilitated 100+ participants and engaged with GCP employees.",
  },
  {
    title: "Coordinator",
    org: "TENSOR, IOE Thapathali",
    detail: "Organized a campus tech fest in collaboration with 3 IT companies.",
  },
  {
    title: "College Representative",
    org: "AWS Cloud Club",
    detail: "Taught cloud fundamentals to 250+ students through hands-on workshops.",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C / C++", "SQL", "PHP", "HTML5", "CSS3"],
  },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "Express", "Redux", "Django", "Tailwind", "WebSocket", "Firebase", "shadcn/ui", "MLflow", "Figma", "jQuery"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "DBeaver"],
  },
  {
    group: "DevOps & Tools",
    items: ["Docker", "GitHub Actions", "CI/CD", "AWS SQS", "Celery", "Prometheus", "Jest", "Node", "Postman", "Optuna", "Hadoop", "Vercel"],
  },
  {
    group: "Platforms",
    items: ["AWS", "Azure", "Google Cloud", "Cloudflare", "Linux", "Windows", "Virtual Machine"],
  },
];

export const marquee = [
  "React", "Next.js", "TypeScript", "Python", "Docker", "PostgreSQL", "MongoDB",
  "AWS", "Azure", "Redis", "Celery", "Prometheus", "Jest", "Tailwind", "MLflow", "Express",
];

export const services = [
  {
    title: "Full-Stack Engineering",
    detail: "Responsive, accessible web apps with Next.js, React and Express — secure APIs, clean data models, solid tests.",
  },
  {
    title: "Machine Learning Systems",
    detail: "From data preprocessing and model training to fine-tuning, distillation and dockerized deployment.",
  },
  {
    title: "DevOps & Performance",
    detail: "CI/CD pipelines, containerization, monitoring with Prometheus, and measurable performance optimization.",
  },
];

export const projectFilters = ["All", "Web", "AI / ML", "Open Source"];

export const projects = [
  {
    slug: "docuscan",
    title: "DocuScan",
    subtitle: "Document classification with OCR",
    category: ["AI / ML", "Web"],
    image: IMG_DOC,
    featured: true,
    year: "2025",
    stack: ["Next.js", "Python", "ResNet18", "Azure Vision"],
    metric: "94% test accuracy",
    description:
      "Full-stack document classification and text-extraction system. Fine-tuned ResNet18 to 94% test accuracy, used Azure Vision OCR for text extraction, and built an annotation tool for boundary adjustment and text editing.",
    github: "https://github.com/khemrajshrestha471/Documents-Classify-GlobalIME",
    live: "https://youtu.be/ScX2yj_w05k",
  },
  {
    slug: "lnn",
    title: "Liquid Neural Network",
    subtitle: "Audio classification on the edge",
    category: ["AI / ML"],
    image: IMG_LNN,
    featured: true,
    year: "2025",
    stack: ["Python", "Deep Learning", "Streamlit"],
    metric: "89.15% acc · 7,832 params",
    description:
      "A Liquid Neural Network for audio classification reaching 89.15% accuracy on UrbanSound8K with only 7,832 parameters and a 68.48 KB memory footprint — ideal for edge devices.",
    github: "https://github.com/khemrajshrestha471/Liquid-Neural-Network",
    live: "https://liquid-neural-network-audio-classification.streamlit.app/",
  },
  {
    slug: "fusenirikshak",
    title: "FuseNirikshak",
    subtitle: "In-browser exam proctoring",
    category: ["AI / ML", "Web"],
    image: IMG_PROCTOR,
    featured: true,
    year: "2024",
    stack: ["React", "Python", "Computer Vision"],
    metric: "Real-time multi-model",
    description:
      "Multi-model online proctoring system that detects suspicious activity live, issues real-time warnings, performs speaker diarization and generates PDF reports, with an admin panel for logs and exam setup.",
    github: "https://github.com/khemrajshrestha471/Inbrowser-Proctoring",
    live: "https://youtu.be/Gxkk5lmqVA0",
  },
  {
    slug: "performance-tracker",
    title: "Performance Tracker",
    subtitle: "Employee performance platform",
    category: ["Web"],
    image: IMG_PERF,
    year: "2025",
    stack: ["Full-Stack", "Vercel"],
    metric: "Live on Vercel",
    description:
      "A web application for tracking and reviewing employee performance, deployed on Vercel.",
    github: "https://github.com/khemrajshrestha471/performance-tracker",
    live: "https://perftracker.vercel.app/",
  },
  {
    slug: "notex",
    title: "NoteX",
    subtitle: "Secure note-taking app",
    category: ["Web"],
    image: IMG_NOTE,
    year: "2025",
    stack: ["Next.js", "Express", "PostgreSQL", "Docker"],
    metric: "OTP + JWT auth",
    description:
      "Dockerized, responsive full-stack note-taking app with OTP verification, JWT authentication, a normalized PostgreSQL schema and query-based sorting. Secured APIs with middleware and unit-tested with Jest.",
    github: "https://github.com/khemrajshrestha471/Coding-Assignment-Leapfrog",
    live: "http://notex.khemrajshrestha.com.np/",
  },
  {
    slug: "merospace",
    title: "meroSpace",
    subtitle: "Rent finder portal",
    category: ["Web"],
    image: IMG_MERO,
    year: "2024",
    stack: ["Next.js", "Express", "Cloudinary"],
    metric: "86/100 Lighthouse SEO",
    description:
      "Full-stack rent finder connecting room uploaders and seekers, with an admin panel, Cloudinary file storage and Vercel deployment.",
    github: "https://github.com/khemrajshrestha471/meroSpace-frontend-deployment",
    live: "https://mero-space.vercel.app/",
  },
  {
    slug: "npm-package",
    title: "Nepal Address Selector",
    subtitle: "Published npm package",
    category: ["Open Source", "Web"],
    image: IMG_NPM,
    year: "2024",
    stack: ["React", "npm"],
    metric: "300+ weekly downloads",
    description:
      "React package for cascading selection of Province, District and Municipality/VDC based on country.",
    github: "https://github.com/khemrajshrestha471/country-province-district-munvdc",
    live: "https://conditional-selection-demo-i15v8bth5-khemraj-shresthas-projects.vercel.app/",
  },
  {
    slug: "tcioe",
    title: "Thapathali Campus Website",
    subtitle: "Official campus website",
    category: ["Web", "Open Source"],
    image: IMG_TCIOE,
    year: "2024",
    stack: ["Next.js", "Jest", "Redux"],
    metric: "93/100 Lighthouse SEO",
    description:
      "Rebuilt the official IOE Thapathali Campus website — accessible (WCAG), fast (3s TTI) and well-tested.",
    github: "https://github.com/Strange18/tcioe-node",
    live: "https://tcioe.edu.np/",
  },
  {
    slug: "fifa",
    title: "FIFA World Cup Analyzer",
    subtitle: "Interactive data analysis",
    category: ["AI / ML"],
    image: IMG_FIFA,
    year: "2023",
    stack: ["Python", "Data Analysis", "Streamlit"],
    metric: "Data storytelling",
    description:
      "Interactive Streamlit app for exploring and visualizing historical FIFA World Cup data.",
    github: "https://github.com/khemrajshrestha471/FIFA_WorldCup_Analyzer",
    live: "https://fifa-worldcup-analyzer.streamlit.app/",
  },
];

export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/khemrajshrestha471" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/khemrajshrestha471/" },
  { name: "LeetCode", icon: "leetcode", url: "https://leetcode.com/khemrajshrestha471/" },
  { name: "X", icon: "x", url: "https://twitter.com/khemrajstha471" },
  { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/khem404x.dev___/" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/khemrajshrestha471" },
  { name: "Discord", icon: "discord", url: "https://discord.com/invite/FGnHhh9ycC" },
];

export const externalLinks = [
  { name: "Blog", url: "http://blog.khemrajshrestha.com.np/" },
  { name: "Activities", url: "http://activity.khemrajshrestha.com.np/" },
  { name: "Certificates", url: "https://certificate.khemrajshrestha.com.np/" },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];
