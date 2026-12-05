// src/portfolio/data/PortfolioData.ts

export type PanelType = 'ABOUT' | 'SKILLS' | 'PROJECTS' | 'ACHIEVEMENTS' | 'VISION';

// --- Data Contracts ---
export interface TimelineEvent { year: string; title: string; description: string; }
export interface AboutContent { biography: string; timeline: TimelineEvent[]; interests: string[]; }

export interface SkillCategory { name: string; skills: string[]; }
export interface SkillsContent { categories: SkillCategory[]; }

export interface Project {
  id: string; title: string; summary: string; description: string;
  technologies: string[]; githubUrl?: string; images: string[]; features: string[];
}
export interface ProjectsContent { featured: Project[]; archive: Project[]; }

export interface Achievement { id: string; title: string; issuer: string; year: string; type: 'CERTIFICATION' | 'AWARD' | 'MILESTONE'; }
export interface AchievementsContent { items: Achievement[]; }

export interface VisionContent {
  philosophy: string;
  roadmap: { phase: string; goal: string; status: 'COMPLETED' | 'IN_PROGRESS' | 'PLANNED' }[];
  startupIdeas: { name: string; pitch: string }[];
}

export type PanelContent = 
  | { type: 'ABOUT'; data: AboutContent }
  | { type: 'SKILLS'; data: SkillsContent }
  | { type: 'PROJECTS'; data: ProjectsContent }
  | { type: 'ACHIEVEMENTS'; data: AchievementsContent }
  | { type: 'VISION'; data: VisionContent };

// --- Actual Data Source ---
export const PORTFOLIO_DATA: Record<PanelType, PanelContent> = {
  ABOUT: {
    type: 'ABOUT',
    data: {
      biography: "Subash is an AI Engineer and Founder dedicated to building intelligent systems that augment human creativity.",
      timeline: [
        { year: "2018", title: "First Line of Code", description: "Wrote a simple Python script that sparked a lifelong passion." },
        { year: "2022", title: "AI Research", description: "Deep dive into Machine Learning, RAG, and LLM architectures." },
        { year: "2024", title: "Subash University", description: "Launched the interactive 3D campus to redefine portfolios." }
      ],
      interests: ["Artificial General Intelligence", "Human-Computer Interaction", "Indie Game Development"]
    }
  },
  SKILLS: {
    type: 'SKILLS',
    data: {
      categories: [
        { name: "AI & Machine Learning", skills: ["PyTorch", "LangChain", "RAG", "Vector Databases"] },
        { name: "Backend & Infrastructure", skills: ["FastAPI", "Docker", "Supabase", "AWS"] },
        { name: "Frontend & 3D", skills: ["React", "Three.js", "React Three Fiber", "GSAP"] }
      ]
    }
  },
  PROJECTS: {
    type: 'PROJECTS',
    data: {
      featured: [
        { id: "mindlog", title: "MindLog", summary: "AI-powered mood tracking and journaling.", description: "Uses LLMs to provide reflective insights on daily habits.", technologies: ["React", "Python", "OpenAI"], images: [], features: ["Sentiment Analysis"] },
        { id: "scaleit", title: "ScaleIT", summary: "SaaS architecture and operations dashboard.", description: "Growth engine for indie hackers.", technologies: ["Next.js", "Supabase"], images: [], features: ["CRM", "Analytics"] }
      ],
      archive: []
    }
  },
  ACHIEVEMENTS: {
    type: 'ACHIEVEMENTS',
    data: {
      items: [
        { id: "aws-cert", title: "AWS Certified Solutions Architect", issuer: "Amazon", year: "2023", type: "CERTIFICATION" },
        { id: "hackathon-win", title: "1st Place AI Hackathon", issuer: "TechFest", year: "2024", type: "AWARD" }
      ]
    }
  },
  VISION: {
    type: 'VISION',
    data: {
      philosophy: "Growth through Iteration.",
      roadmap: [
        { phase: "Phase 1", goal: "Master AI Engineering", status: "COMPLETED" },
        { phase: "Phase 2", goal: "Build Scalable SaaS", status: "IN_PROGRESS" },
        { phase: "Phase 3", goal: "Launch AI Startup", status: "PLANNED" }
      ],
      startupIdeas: [{ name: "ScaleIT", pitch: "Automated operations dashboard for indie hackers." }]
    }
  }
};
