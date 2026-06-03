export const siteConfig = {
  name: "Iksha Malhotra",
  title: "Iksha Malhotra - Software Developer",
  description:
    "Computer Science student building practical software and AI-powered systems. Full-stack developer with experience in machine learning, scalable web applications, and product engineering.",
  url: "https://iksha.dev",
};

export const profile = {
  name: "Iksha Malhotra",
  headline: "Software Developer · AI Enthusiast · Full-Stack Developer",
  location: "Gurgaon, India",
  email: "iksha16005@gmail.com",
  linkedin: "https://linkedin.com/in/iksha-malhotra",
  github: "https://github.com/ikshamalhotra",
  resumeUrl: "/iksha_resume.pdf",
  intro:
    "Computer Science student building practical software and AI-powered systems - with experience across full-stack development, machine learning workflows, and real-world product engineering.",
};

export const highlights = [
  { label: "CGPA", value: "10.0", sublabel: "/ 10.0" },
  { label: "Professional Roles", value: "2", sublabel: "Experiences" },
  { label: "Major Projects", value: "7", sublabel: "Built" },
  { label: "NPTEL NLP", value: "Top 1%", sublabel: "IIT Kharagpur" },
];

export const about = {
  paragraphs: [
    "I'm a B.Tech Computer Science student at SRM Institute of Science and Technology, graduating in May 2027. My work sits at the intersection of software engineering and applied AI - I like building things that are useful, well-structured, and built to last.",
    "Over the past year, I've worked on full-stack e-commerce platforms, AI-driven healthcare systems, and civic technology tools. I care about clean architecture, thoughtful interfaces, and shipping work that solves real problems - not just checkbox features.",
    "I'm looking for internship opportunities where I can contribute to meaningful product engineering, work with strong teams, and keep growing as a developer.",
  ],
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    school: "SRM Institute of Science and Technology",
    cgpa: "10.0 / 10.0",
    graduation: "May 2027",
  },
};

export const experiences = [
  {
    role: "Full Stack Developer",
    type: "Freelance",
    company: "House of Jaslin",
    period: "2024",
    bullets: [
      "Built a full-stack e-commerce fashion platform using React.js with Firebase and Firestore as the backend - handling product listings, cart logic, and order flow end-to-end.",
      "Designed Firestore data models and implemented Firebase Cloud Functions for server-side operations including order processing and inventory sync.",
      "Developed authentication flows, an admin dashboard for inventory management, and role-based access controls for store operations.",
    ],
  },
  {
    role: "AI Engineering Intern",
    type: "Internship",
    company: "Infosys Springboard",
    period: "2024",
    bullets: [
      "Built a machine learning pipeline for processing and classifying healthcare records using ICD-10 medical coding standards.",
      "Implemented data preprocessing, feature engineering, and model training workflows for structured medical datasets.",
      "Developed a Streamlit-based visualization interface for exploring classification results and model performance metrics.",
    ],
  },
];

export const projects = [
  {
    title: "AI-Enhanced EHR System",
    subtitle: "Healthcare Data Processing Pipeline",
    tags: ["AI", "Systems"],
    tech: ["Python", "Machine Learning", "Streamlit", "ICD-10"],
    summary:
      "A machine learning pipeline for processing and classifying healthcare records using ICD-10 medical coding standards.",
    bullets: [
      "Built data preprocessing, feature engineering, and model training workflows for structured medical datasets",
      "Implemented a robust classification system to automate medical record categorization",
      "Developed a Streamlit-based visualization interface for exploring classification results and model performance metrics",
    ],
    github: "https://github.com/IkshaMalhotra/AI_Enhanced_EHR_TeamA_Infosys_Springboard"
  },
  {
    title: "Mess-Ease",
    subtitle: "AI-Powered Mess Management System",
    tags: ["AI", "Full Stack"],
    tech: ["Python", "React.js", "TensorFlow", "Firebase", "REST APIs"],
    summary:
      "An intelligent mess management platform that uses AI to optimize meal planning, reduce food waste, and streamline dining operations for institutional settings.",
    bullets: [
      "Built demand forecasting models using historical consumption data to predict meal quantities and reduce waste",
      "Designed a feedback-driven menu optimization system with real-time analytics for mess administrators",
      "Implemented a full-stack dashboard with role-based access for students, staff, and management",
    ],
    github: "https://github.com/Adyyyyyyyyy/Mess-Ease"
  },
  {
    title: "FleetOps Command",
    subtitle: "Defence Fleet Management System",
    tags: ["Systems", "Full Stack"],
    tech: ["React.js", "Node.js", "MongoDB", "REST APIs", "Google Maps API"],
    summary:
      "A fleet management platform designed for defence logistics - tracking vehicles, managing maintenance schedules, and optimizing route assignments.",
    bullets: [
      "Built vehicle tracking and assignment workflows with real-time status updates and route optimization",
      "Designed a maintenance scheduling system with automated alerts and service history tracking",
      "Implemented role-based dashboards for fleet commanders, drivers, and maintenance crews",
    ],
  },
  {
    title: "JanSevak",
    subtitle: "Civic Issue Management Platform",
    tags: ["Full Stack", "Systems"],
    tech: ["React.js", "Node.js", "MongoDB", "Twilio", "REST APIs"],
    summary:
      "A civic technology platform that enables citizens to report local issues, track resolution progress, and hold municipal authorities accountable.",
    bullets: [
      "Developed issue reporting and tracking workflows with geolocation tagging and status management",
      "Integrated Twilio for SMS notifications to keep citizens updated on issue resolution progress",
      "Built admin dashboards with analytics for municipal teams to prioritize and resolve reported issues",
    ],
    github: "https://github.com/Anushkamahajan6/JanSevak/tree/main"
  },
  {
    title: "EasyBeema",
    subtitle: "Digital Insurance Marketplace",
    tags: ["Full Stack", "Frontend"],
    tech: ["React.js", "Tailwind CSS", "React Router", "React Icons"],
    summary:
      "A trusted digital insurance marketplace frontend that simplifies comparing, choosing, and purchasing insurance coverage.",
    bullets: [
      "Built a complete insurance purchase flow with KYC verification, OTP modals, and plan comparison tools",
      "Implemented a shared layout pattern with class-variance-authority for robust, reusable UI components",
      "Designed an intuitive dashboard for managing active policies and exploring product offerings",
    ],
    github: "https://github.com/IkshaMalhotra/EasyBeema"
  },
  {
    title: "VoiceGuard",
    subtitle: "Advanced Voice Authentication System",
    tags: ["Systems", "Frontend"],
    tech: ["JavaScript", "HTML/CSS", "Web Speech API", "AudioContext"],
    summary:
      "A secure authentication system combining voice biometrics and pattern-based login to provide a multi-modal, accessible alternative to passwords.",
    bullets: [
      "Integrated Web Speech API and AudioContext to capture and process voice samples for a unique voiceprint",
      "Developed a dual-mode security system supporting both voice authentication and a visual dot-grid pattern fallback",
      "Built a polished UI with real-time waveform feedback to ensure high accessibility for visually or hearing impaired users",
    ],
    github: "https://github.com/IkshaMalhotra/VoiceGuard",
    demo: "https://ikshamalhotra.github.io/VoiceGuard/"
  },
  {
    title: "Real-Time Facial Emotion Recognition",
    subtitle: "CNN-Based Emotion Classification",
    tags: ["AI", "Computer Vision"],
    tech: ["Python", "TensorFlow", "OpenCV", "Deep Learning"],
    summary:
      "An AI system that detects and classifies human emotions in real-time using a webcam and a Convolutional Neural Network.",
    bullets: [
      "Trained and deployed a CNN on the FER-2013 dataset to classify 7 distinct human emotions",
      "Integrated OpenCV for live video processing and real-time facial expression inference",
      "Applied data augmentation and model optimization strategies to maximize classification accuracy",
    ],
  },
];

export const skillCategories = [
  {
    category: "Languages",
    skills: ["C++", "Python", "JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "HTML/CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "REST APIs", "Firebase", "Cloud Functions"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "Firestore", "PostgreSQL"],
  },
  {
    category: "AI / ML",
    skills: [
      "PyTorch",
      "TensorFlow",
      "NLP",
      "Computer Vision",
      "Feature Engineering",
      "Model Fine-Tuning",
    ],
  },
  {
    category: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "System Design",
    ],
  },
  {
    category: "Tools",
    skills: [
      "Git/GitHub",
      "Jupyter Notebook",
      "Streamlit",
      "OpenCV",
      "Twilio",
      "Google Fit API",
    ],
  },
  {
    category: "DevOps & Deployment",
    skills: [
      "Vercel",
      "Firebase Hosting",
      "Render",
      "CI/CD",
      "Agile / SDLC",
    ],
  },
];

export const achievements = [
  {
    title: "Academic Excellence Award",
    detail: "10.0 / 10.0 CGPA",
    description:
      "Maintained a perfect grade point average across all semesters at SRM Institute of Science and Technology.",
  },
  {
    title: "Top 1% - NPTEL NLP Course",
    detail: "IIT Kharagpur",
    description:
      "Scored in the top 1% of participants in the Natural Language Processing course conducted by IIT Kharagpur through the NPTEL platform.",
  },
];

export const values = [
  {
    title: "AI-Assisted Engineering",
    description:
      "Interested in building software that uses AI as a practical tool - not hype, but real utility in workflows and product features.",
  },
  {
    title: "Product-Driven Development",
    description:
      "I care about why something is being built, not just how. Understanding users and business context makes engineering decisions sharper.",
  },
  {
    title: "Scalable Systems",
    description:
      "Drawn to problems around scale - clean APIs, modular architecture, and systems that hold up under real usage.",
  },
  {
    title: "Collaborative Building",
    description:
      "Best work happens in teams. I value code reviews, cross-functional collaboration, and building with people who push each other to improve.",
  },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
