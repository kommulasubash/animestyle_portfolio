export interface Project {
  id: string;
  title: string;
  summary: string;              // 1-line for booth display
  description: string;          // full panel description
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  images: string[];             // public/ paths
  features: string[];           // bullet points in panel
  highlight: boolean;           // featured in Innovation Center
}

export interface SkillCategory {
  id: string;
  name: string;                 // "AI / ML", "Frontend", etc.
  icon: string;                 // emoji or icon name
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;   // proficiency for visual bar
  tags?: string[];
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  institution: string;
  description: string;
  type: 'education' | 'project' | 'milestone' | 'certification';
  icon?: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  type: 'certificate' | 'award' | 'internship' | 'milestone';
  credentialUrl?: string;
}

export interface VisionEntry {
  id: string;
  title: string;
  description: string;
  timeframe: 'short' | 'mid' | 'long';
  icon?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
  description: string;
  courses?: string[];
  activities?: string[];
}

export type ContentItem =
  | { type: 'project'; data: Project }
  | { type: 'skills'; data: SkillCategory[] }
  | { type: 'timeline'; data: TimelineEntry[] }
  | { type: 'achievements'; data: Achievement[] }
  | { type: 'vision'; data: VisionEntry[] }
  | { type: 'education'; data: Education };
