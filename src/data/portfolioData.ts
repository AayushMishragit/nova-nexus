import { Project, SkillGroup, ExperienceItem } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "unievent",
    title: "UniEvent",
    shortDescription: "Interactive college event discovery and secure role-based administrative directory platform.",
    description: "UniEvent is a high-performance full-stack ecosystem engineered specifically to streamline multi-tier college events. It enables students to discover live occurrences while ensuring secure, protected navigation privileges across different organizational ranks.",
    category: "Full Stack",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Socket.IO (Research)", "JWT Auth"],
    bannerImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Secure Role-Based Authentication Routing (Student vs. Faculty vs. Core Admins)",
      "Protected dashboard pipelines ensuring clean administrative controls",
      "Event discovery grid interfaces with responsive search models",
      "Dynamic data administration panel for scheduling, registering, and listing reviews",
      "Ongoing research towards real-time messaging pipeline configurations with Socket.IO"
    ],
    architecture: [
      "Client-Tier: React SPA bundled with high-performance Vite utilities and modern responsive states",
      "Server-Tier: Express.js server configuring RESTful routes, JWT decryptors, and robust privilege check middleware",
      "Database-Tier: MongoDB collections modeling users, event assets, and authorization logs"
    ],
    challenges: [
      "Optimizing client-side route guards: Prevented illegal access loops for unauthorized administrative routes using synchronized state-rehydration.",
      "Real-time pipeline structuring: Researching custom event event-emitters to support push alerts safely inside parallel server tasks."
    ],
    futurePlans: [
      "Integrate automated event poster generators powered by Vertex AI API",
      "Deploy full WebSocket state updates for real-time seat capacities",
      "Launch calendar subscription syndication (iCal format download links)"
    ],
    githubUrl: "https://github.com/AayushMishragit",
    metrics: [
      { label: "Auth Modules", value: "3 Roles" },
      { label: "Target Latency", value: "<150ms" },
      { label: "Data Entities", value: "8 Schemas" }
    ]
  },
  {
    id: "atlasdesk",
    title: "AtlasDesk",
    shortDescription: "Ultra-fluid responsive dashboard shell and modular reusable UI asset component library.",
    description: "AtlasDesk is a modern developer ergonomic blueprint. It introduces a clean modular UI asset catalog designed for accelerated client-side dashboard deployment, complete with high-fps route navigation emulation.",
    category: "UI System",
    technologies: ["React.js", "Tailwind CSS", "Vite", "Component Systems", "Framer Motion"],
    bannerImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Highly responsive dual-mode panel layout structures",
      "Modular library of decoupled, customizable UI wrappers (Cards, Indicators, Tabs)",
      "Optimized client-side rendering with minimized paint triggers and CSS footprint",
      "Pixel-perfect visual harmony across massive multi-panel viewports"
    ],
    architecture: [
      "Layout Engine: Self-contained Flex / Grid composites keeping responsive metrics fluid",
      "Component Store: Decentralized stateless components promoting high reusability",
      "Styles System: Configured Tailwind tokens delivering color consistency across frames"
    ],
    challenges: [
      "Minimizing horizontal scroll bleed: Standardized absolute layouts inside narrow viewports, replacing inline offsets with margin-safe spacing.",
      "Accelerating paint speeds: Restricted high-cost backdrop filters to static cards, leaving general grids responsive and lightweight."
    ],
    futurePlans: [
      "Export AtlasDesk as a standalone npm utility package",
      "Incorporate dark-mode auto-remapping algorithms based on user ambient time trackers",
      "Incorporate keyboard-only grid traversal rules"
    ],
    githubUrl: "https://github.com/AayushMishragit",
    metrics: [
      { label: "FPS Render Velocity", value: "60 FPS" },
      { label: "Tailwind Classes Saved", value: "35%" },
      { label: "Reusable Assets", value: "24 UI Elements" }
    ]
  },
  {
    id: "nova-nexus",
    title: "Nova Nexus Portfolio System",
    shortDescription: "A futuristic AI-powered operating environment displaying developer archives in cinematic quality.",
    description: "The core architecture driving this portfolio. Nova Nexus functions as a digital operating proxy, embedding Google Gemini model API calls into a cyber-noir ambient visual interface.",
    category: "Full Stack",
    technologies: ["Express", "React", "Gemini 3.5 Flash", "esbuild CJS", "Tailwind CSS"],
    bannerImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Proxy API route architecture for complete secret key isolation",
      "Command palette terminal console matching Ctrl+K system triggers",
      "Real-time text streams with dynamic client routing action callbacks",
      "Ambient grid systems, custom light particles, and soundwave visualization animations"
    ],
    architecture: [
      "AI Pipeline: Express route fetching raw chats, binding biographical matrices, and piping to Google Gemini-3.5-Flash",
      "Routing Core: Dual State router preserving real-time browser hash changes",
      "Visual Core: Staggered spring animations crafted via high-performance Motion vectors"
    ],
    challenges: [
      "Hiding secure variables: Designed backend proxy route /api/chat keeping process.env.GEMINI_API_KEY absolutely client-hidden.",
      "Dynamic layout morphing: Rendered micro-windows for chat modules without breaking core viewport sizes"
    ],
    futurePlans: [
      "Support developer terminal voice-to-text queries using Gemini Live streaming PCM links",
      "Incorporate full user personalization profile matching memory tokens",
      "Develop custom audio synth soundscapes for full immersive exploration"
    ],
    metrics: [
      { label: "Response Rate", value: "<700ms" },
      { label: "Interaction Modes", value: "3 UI Panels" },
      { label: "Acoustic Synthesizer", value: "Online" }
    ]
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Stack",
    skills: [
      { name: "React.js", level: 92, icon: "React" },
      { name: "JavaScript (ES6+)", level: 90, icon: "JS" },
      { name: "HTML5 / CSS3", level: 95, icon: "HTML" },
      { name: "Tailwind CSS", level: 94, icon: "Tailwind" },
      { name: "Bootstrap", level: 85, icon: "Bootstrap" }
    ]
  },
  {
    category: "Backend & Systems",
    skills: [
      { name: "Node.js", level: 80, icon: "Node" },
      { name: "Express.js", level: 82, icon: "Express" },
      { name: "REST APIs", level: 88, icon: "API" },
      { name: "Role-Based Auth", level: 85, icon: "Auth" }
    ]
  },
  {
    category: "Programming & DBMS",
    skills: [
      { name: "Python", level: 84, icon: "Python" },
      { name: "C", level: 78, icon: "C" },
      { name: "Kotlin (Basics)", level: 60, icon: "Kotlin" },
      { name: "MongoDB", level: 75, icon: "Mongo" },
      { name: "Firebase Studio", level: 80, icon: "Firebase" }
    ]
  },
  {
    category: "AI & Modern Tools",
    skills: [
      { name: "Gemini AI", level: 90, icon: "Gemini" },
      { name: "Vertex AI", level: 82, icon: "Vertex" },
      { name: "Prompt Design", level: 95, icon: "Prompt" },
      { name: "Git / GitHub", level: 88, icon: "Git" },
      { name: "AWS Academy", level: 78, icon: "AWS" },
      { name: "Postman", level: 86, icon: "Postman" }
    ]
  },
  {
    category: "Design Foundations",
    skills: [
      { name: "Figma (Interface Planning)", level: 88, icon: "Figma" },
      { name: "Wireframing & Prototypes", level: 85, icon: "Wireframe" },
      { name: "Data Visualization", level: 82, icon: "D3" }
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Frontend Intern",
    company: "Truck Hai",
    location: "Indore, MP, India",
    period: "Dec 2025 – Present",
    highlights: [
      "Structuring high-fidelity custom UI layouts using modern React.js for operational tools",
      "Designing responsive, elegant multi-device dashboards maintaining perfect usability",
      "Collaborating with backend developers to link live data modules efficiently"
    ],
    skillsAssociated: ["React.js", "JavaScript", "Tailwind CSS", "Responsive Design"]
  },
  {
    role: "Engineering Intern",
    company: "Amenses Innovation Pvt. Ltd.",
    location: "Indore, MP, India",
    period: "Feb 2026 – Present",
    highlights: [
      "Gaining core experience in agile, fast-paced production processes",
      "Verifying secure and stable frontend software builds via meticulous testing structures",
      "Optimizing rendering speed limits and modular asset hierarchies"
    ],
    skillsAssociated: ["React.js", "Testing", "Agile Processes", "Code Auditing"]
  }
];

export const BIOGRAPHY = {
  name: "Aayush Mishra",
  title1: "Frontend & Product Engineer",
  title2: "Immersive UI Architect & Full-Stack Builder",
  location: "Indore, Madhya Pradesh, India",
  email: "mishraayu185@gmail.com",
  phone: "+91-7477268900",
  linkedin: "https://linkedin.com/in/aayush-mishra-b481b6290",
  github: "https://github.com/AayushMishragit",
  aboutQuote: "Building digital operating interfaces with cinematic attention to detail and AI-driven capability.",
  aboutStory: "I am a B.Tech Computer Science student, frontend engineering intern, and full-stack technologist who rejects standard template websites and cookie-cutter layouts. My design and code focus strictly on clean layouts, high-performance interactions, and modern cognitive systems.\n\nThrough internships at Truck Hai and Amenses Innovation, I have learned how to ship reliable React components in real world corporate systems. My personal works, such as UniEvent (a secure multi-role system) and AtlasDesk (fluid component dashboards) demonstrate my love for pixel-perfect design combined with clear back-ends and state tracking files. Currently seeking a Graduate Engineer Trainee role at Softude to translate system logic into polished customer experiences.",
  education: {
    institution: "Chameli Devi Group of Institutions (CDGI)",
    location: "Indore, MP",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    period: "2023 – 2027",
    aggregate: "B.Tech Aggregate > 65% (Ongoing)",
    scores: [
      { exam: "Class 12th (MP Board)", score: "78.34%" },
      { exam: "Class 10th (MP Board)", score: "60.00%" }
    ]
  },
  certifications: [
    { name: "Google Gemini & Streamlit GenAI App Badge", issuer: "Google Cloud" },
    { name: "Prompt Design in Vertex AI Badge", issuer: "Google Cloud / Qwiklabs" },
    { name: "AWS Academy Graduate Cloud Foundations", issuer: "Amazon Web Services" },
    { name: "Operations Head Core Member (Cracked Digital)", issuer: "CDGI Student Systems" }
  ]
};
