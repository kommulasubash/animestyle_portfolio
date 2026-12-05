import type { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'ai_doc_qa',
    title: 'AI Document Q&A Chatbot',
    summary: 'RAG pipeline chatbot for PDF/document querying',
    description: `A production-grade RAG pipeline using LangChain, FAISS, 
    and Groq API. Users upload documents and ask natural language questions. 
    Built with Streamlit UI and HuggingFace embeddings.`,
    technologies: ['Python', 'LangChain', 'FAISS', 'Groq API', 'Streamlit', 'HuggingFace'],
    githubUrl: 'https://github.com/kommulasubash/ai-doc-qa',
    images: ['/assets/projects/doc-qa-preview.webp'],
    features: [
      'Multi-document ingestion and chunking',
      'Semantic search via FAISS vector store',
      'Sub-second response with Groq LLaMA3',
      'Source attribution per answer',
    ],
    highlight: true,
  },
  {
    id: 'portfolio_v1',
    title: '3D Anime Portfolio',
    summary: 'Interactive web-based 3D campus portfolio',
    description: `A fully interactive, game-like 3D portfolio built with React Three Fiber, Next.js, and Rapier Physics. Inspired by anime school campuses, users can explore buildings to discover projects and skills.`,
    technologies: ['TypeScript', 'React Three Fiber', 'Next.js', 'Tailwind', 'Zustand', 'Rapier'],
    githubUrl: 'https://github.com/kommulasubash/animestyle_portfolio',
    images: ['/assets/projects/portfolio-preview.webp'],
    features: [
      'Custom 3D character controller',
      'Physics-based interaction system',
      'Dynamic HTML/UI overlays synced with 3D space',
      'Optimized performance with instancing and lazy loading',
    ],
    highlight: true,
  }
];
