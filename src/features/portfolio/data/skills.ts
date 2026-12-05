import type { SkillCategory } from '../types';

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: '💻',
    skills: [
      { name: 'React / Next.js', level: 5, tags: ['React 18', 'App Router'] },
      { name: 'TypeScript', level: 4 },
      { name: 'Tailwind CSS', level: 5 },
      { name: 'React Three Fiber', level: 4, tags: ['Three.js', 'WebGL'] },
    ]
  },
  {
    id: 'backend',
    name: 'Backend & Cloud',
    icon: '☁️',
    skills: [
      { name: 'Node.js', level: 4 },
      { name: 'Python', level: 4 },
      { name: 'PostgreSQL', level: 3 },
      { name: 'AWS', level: 3, tags: ['S3', 'EC2'] },
    ]
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    icon: '🤖',
    skills: [
      { name: 'LangChain', level: 4 },
      { name: 'Vector DBs (FAISS/Pinecone)', level: 4 },
      { name: 'LLM Prompt Engineering', level: 5 },
    ]
  }
];
