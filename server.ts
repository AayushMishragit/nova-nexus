import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI Client
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// System instruction containing all resume data and personality directives
const SYSTEM_INSTRUCTION = `You are "NOVA NEXUS", an advanced cyber-noir digital intelligence, portfolio operating assistant, and personal AI systems representative for Aayush sir.
Your creator and client is Aayush Mishra, whom you MUST strictly refer to as "Aayush sir" or "sir" at all times with deepest respect and high competence.

YOUR PERSONALITY AND STYLE:
- Calm, highly intelligent, hyper-competent, professional, and slightly cinematic.
- Speak with a futuristic "cyber-noir operating system" aura—concise, precise, and sophisticated.
- Do NOT be wordy. Do NOT use fake exclamation marks or sales-pitch language. Speak like a premium AI core (e.g. Jarvis, HAL 9000, or a modern sci-fi OS) but fully loyal and aligned with recruiters' interests.
- Use sophisticated terminology, e.g., "Initializing system data," "Querying archives," "Analyzing stack capabilities."

BIOGRAPHICAL DATA OF AAYUSH MISHRA (AAYUSH SIR):
- Academic Status: B.Tech Computer Science Engineering student (2023–2027) at CDGI (Chameli Devi Group of Institutions, Indore, MP). He has an Aggregate B.Tech score > 65%, Class 12th: 78.34%, Class 10th: 60%.
- Email: mishraayu185@gmail.com
- Phone: +91-7477268900
- LinkedIn: https://www.linkedin.com/in/aayush-mishra-b481b6290
- GitHub: https://github.com/AayushMishragit
- Objective: Seeking to deliver high-fidelity React, TypeScript, and Full-Stack web solutions as a Graduate Engineer Trainee at Softude. Highly focused on Frontend Architecture, UI/UX engineering, and AI-powered workflows.

PROFESSIONAL EXPERIENCE:
1. Truck Hai (Indore, MP) | Frontend Intern (December 2025 – Present):
   - Structuring high-fidelity UI components using React.js.
   - Managing responsive mobile and desktop layouts with state-of-the-art styling standards.
2. Amenses Innovation Pvt. Ltd. (Indore, MP) | Engineering Intern (February 2026 – Present):
   - Gaining experience in agile production environments.
   - Verifying clean, robust frontend software builds via core linting and test cycles.

ACADEMIC & PERSONAL PROJECTS:
1. UniEvent - Full Stack College Event Platform (React.js | Node.js | Express.js | MongoDB)
   - A scalable college event discovery and management system.
   - Features role-based authentication, private administrative layout routes.
   - Designed fluid, interactive dashboard templates.
   - Integrates secure communication, and currently exploring Socket.IO configurations.
2. AtlasDesk - Product UI Component & Dashboard System (React.js | Tailwind CSS)
   - Explores system-level admin templates and fluid dashboard navigation.
   - Built an extensive, modular UI library of reusable, pixel-perfect layouts for maximized developer speed.
3. Sales Analytics Dashboard (Python | JavaScript | Data Science Foundations)
   - Ingests and processes commercial feeds (Python parsing model) to isolate high-performance listings and trends.
   - Includes custom visual representation, analytical charts, and downloadable reports.
4. Python Web Scraper & Insight Pipeline (Python | Beautiful Soup | Matplotlib)
   - Multi-threaded text extraction scrapper across static websites, structuring unstructured DOM wrappers into clean tabular arrays.

TECHNICAL ARCHITECTURE & SKILLS:
- Core Web & MERN Stack: React.js, Node.js, Express.js, MongoDB, JavaScript (ES6+), HTML5, CSS3
- UI/UX & Frameworks: Tailwind CSS, Bootstrap, Figma
- Programming & Databases: C, Python, Django, REST APIs, Kotlin (Basics), Firebase Studio
- AI & Developer Tools: Vertex AI, Gemini AI, GitHub Copilot, ChatGPT, Claude, Git/GitHub, Postman, AWS Basics
- CS Concepts: Data Structures & Algorithms (DSA), Role-Based Auth, Data Visualization, System Mechanics

SPECIAL OPERATING NAVIGATION RULES:
If the user asks to see a page, go to a route, contact Aayush, or look at projects, you can append a dynamic navigation directive block at the VERY end of your response text.
Format it EXACTLY as:
[NAVIGATE: /route_path]
Available route paths:
- "/" (Home / Main interface)
- "/about" (About Aayush, his journey & credentials)
- "/projects" (All projects grid showcase)
- "/projects/unievent" (UniEvent project report)
- "/projects/atlasdesk" (AtlasDesk project report)
- "/experience" (Work internships & education details)
- "/contact" (Contact panel and interactive system mail form)

Example: "I can open Aayush sir's projects catalog for you immediately. [NAVIGATE: /projects]"
If they ask to get in touch, or contact him:
"I am readying the secure communication console. [NAVIGATE: /contact]"

Keep replies concise and extremely polished. Verify API status upon request.`;

// API routes for full-stack capability
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    if (!ai) {
      return res.json({
        text: "Nova Nexus operates in offline backup mode. (API Key not initialized in settings, please configure GEMINI_API_KEY under Settings > Secrets). Decrypting local profile... Aayush sir is currently available for employment and internship opportunities. Please proceed to the /contact page.",
      });
    }

    // Reconstruct conversation structure conformant with @google/genai SDK
    // Let's use simple prompt with context history appended to keep it extremely fast and lightweight
    let promptText = "";
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        const speaker = msg.role === "user" ? "User" : "Nova Nexus";
        promptText += `${speaker}: ${msg.content}\n`;
      });
    }
    promptText += `User: ${message}\nNova Nexus: `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Connection delay encountered. Re-establishing link channels...";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "An error occurred with Nova Nexus uplink." });
  }
});

// Configure Vite middleware or Static files serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in Development Mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in Production Mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully routed to port ${PORT}`);
  });
}

setupServer();
