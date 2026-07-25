export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: "Full Stack" | "UI System" | "Data Science & Scripting";
  technologies: string[];
  bannerImage: string;
  features: string[];
  architecture: string[];
  challenges: string[];
  futurePlans: string[];
  githubUrl?: string;
  liveUrl?: string;
  metrics?: { label: string; value: string }[];
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number; icon: string }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  skillsAssociated: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
