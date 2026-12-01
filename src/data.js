import {
  FaBrain,
  FaCode,
  FaCertificate,
  FaComments,
  FaCubes,
  FaDatabase,
  FaFileAlt,
  FaFire,
  FaFont,
  FaLink,
  FaMedal,
  FaProjectDiagram,
  FaRobot,
  FaServer,
  FaSitemap,
  FaTasks,
  FaTools,
  FaTrophy,
  FaUniversity,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export const personal = {
  name: 'Aman Puskar',
  role: 'AI & Automation Engineering',
  tagline: 'GenAI | RAG | NLP',
  email: 'amanpuskaremg25@gmail.com',
  phone: '+91 9811559451',
  location: 'Greater Noida, India',
  github: 'https://github.com/Aman-Puskar',
  leetcode: 'https://leetcode.com/aman_puskar12',
  shortSummary:
    'AI-focused full-stack developer building GenAI tools, RAG pipelines and NLP/OCR automation that turn manual workflows into AI-assisted solutions.',
  summary:
    'AI-focused Full-Stack Developer with hands-on experience building GenAI tools, RAG pipelines, and NLP/OCR-based automation, backed by a strong DSA foundation (750+ problems solved). Comfortable working across the stack in Python, FastAPI, React, and Spring Boot, connecting APIs and services to turn manual, repetitive workflows into automated, AI-assisted solutions. Curious about applying LLMs to real problems and quick to pick up new AI platforms and frameworks.',
};

export const heroStats = [
  { value: '750+', label: 'Problems solved' },
  { value: '3', label: 'Major projects' },
  { value: '4', label: 'Certifications' },
];

export const roles = ['GenAI Engineer', 'RAG Builder', 'NLP Enthusiast', 'Full-Stack Developer'];

export const heroTech = [
  {
    name: 'RAG Pipelines',
    icon: FaProjectDiagram,
    tip: 'Document Q&A and Government Policies Advisor.',
  },
  {
    name: 'Pinecone',
    icon: FaCubes,
    tip: 'Stored document embeddings for vector search at R Systems.',
  },
  {
    name: 'Vector Database',
    icon: FaDatabase,
    tip: 'Retrieval layer for the Government Policies Advisor.',
  },
  {
    name: 'SpaCy',
    icon: FaFont,
    tip: 'Text cleaning and tokenizing in the document Q&A pipeline.',
  },
  {
    name: 'LangChain',
    icon: FaLink,
    tip: 'Agentic RAG chain and hybrid search in the advisor.',
  },
  {
    name: 'LangGraph',
    icon: FaSitemap,
    tip: 'Orchestrates multi-step agent workflows in the advisor.',
  },
];

export const education = [
  {
    school: 'Noida Institute Of Engineering And Technology',
    place: 'Greater Noida, India',
    degree: 'B.Tech',
    score: '74%',
    period: '2022 – 2026',
  },
  {
    school: 'Aster Public School',
    place: 'Greater Noida, India',
    degree: 'Senior Secondary (CBSE)',
    score: '84%',
    period: '2022',
  },
  {
    school: 'Aster Public School',
    place: 'Greater Noida, India',
    degree: 'Secondary (CBSE)',
    score: '93.8%',
    period: '2020',
  },
];

export const internship = {
  role: 'Intern – Generative AI / NLP',
  company: 'R Systems Int. Ltd',
  points: [
    'Built a Retrieval-Augmented Generation (RAG) system for document-based QnA, automating what was previously a manual document lookup and review process.',
    'Designed OCR pipelines to extract and structure text from scanned PDFs and unstructured documents for downstream automation.',
    'Applied NLP techniques for text preprocessing, semantic embeddings, and retrieval tuning to reduce manual effort in answering document-based queries.',
    'Built and optimized vector search pipelines using embedding models and Pinecone-based indexing.',
    'Evaluated retrieval and prompting strategies, improving answer accuracy through iterative prompt engineering.',
  ],
};

export const skillGroups = [
  {
    title: 'Languages',
    icon: FaCode,
    color: '#012E92',
    items: ['Python', 'FastAPI', 'Java', 'SQL', 'JavaScript'],
  },
  {
    title: 'Full Stack',
    icon: FaServer,
    color: '#0695B4',
    items: ['Spring Boot', 'Spring MVC', 'React.js', 'MySQL'],
  },
  {
    title: 'AI / GenAI',
    icon: FaBrain,
    color: '#841C9D',
    wide: true,
    items: [
      'LangChain',
      'RAG Pipelines',
      'Pinecone',
      'Prompt Engineering',
      'Semantic Embeddings',
      'Vector Search',
      'OCR',
      'TensorFlow',
      'Keras',
      'spaCy',
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: FaTools,
    color: '#F77A08',
    wide: true,
    items: ['VS Code', 'IntelliJ IDEA', 'Git', 'Jupyter', 'Render', 'Vercel', 'GitHub', 'Kaggle'],
  },
];

export const softSkills = ['Problem-Solving', 'Team Collaboration', 'Creativity', 'Time Management'];

export const projects = [
  {
    title: 'GenAI-Powered Resume Intelligence System',
    icon: FaFileAlt,
    color: '#27AC07',
    stack: ['React', 'FastAPI', 'MySQL', 'FAISS', 'LLM Extraction', 'Text-to-SQL', 'RAG', 'JWT', 'RBAC'],
    points: [
      'Engineered a full-stack GenAI application (React, FastAPI, MySQL, FAISS) featuring LLM-based resume information extraction, structured data persistence, and vector indexing for intelligent candidate discovery.',
      'Developed a multi-strategy query engine integrating Text-to-SQL, RAG-based semantic retrieval, and combined SQL-RAG pipelines, with JWT authentication and role-based access control for secure resume management, PDF downloads, and admin/member operations.',
    ],
    link: personal.github,
  },
  {
    title: 'AI Talk Circuit',
    icon: FaComments,
    color: '#012E92',
    stack: ['React', 'Spring Boot', 'WebSockets', 'STOMP', 'WebRTC', 'AI Chatbot'],
    points: [
      'Built a full-stack real-time chat app with end-to-end encryption, file sharing, and presence tracking, then added an AI chatbot agent to summarize conversations and assist users in real time.',
      'Implemented secure room-based communication and custom access control; scoped voice/video calling via WebRTC as a follow-on feature.',
    ],
    link: personal.github,
  },
  {
    title: 'RAG-Based Government Policies Advisor',
    icon: FaRobot,
    color: '#841C9D',
    stack: ['LangChain', 'Hybrid Search', 'Vector DB', 'Google Search', 'RBAC'],
    points: [
      'Developed and deployed an agentic RAG application using LangChain, hybrid search, and vector databases to retrieve relevant government policy information.',
      'Integrated Google Search for real-time policy updates, combining document retrieval and web search for context-aware, up-to-date tracking.',
      'Implemented role-based access control and task lifecycle automation, with a dashboard for tracking deadlines and team productivity.',
    ],
    link: personal.github,
  },
  {
    title: 'Team Task Manager',
    icon: FaTasks,
    color: '#0695B4',
    stack: ['React', 'Spring Boot', 'REST APIs'],
    points: [
      'Built a full-stack Team Task Manager automating project creation, task assignment, and real-time progress tracking.',
    ],
    link: personal.github,
  },
];

export const certifications = [
  'Introduction to AIML',
  'Python for Data Science and AI Development',
  'Deep Learning for Developers',
  'Natural Language Processing with Python',
];

export const achievements = [
  { value: '750+', label: 'Questions solved across LeetCode & CodeChef', icon: FaCode, color: '#012E92' },
  { value: '100', label: 'Day streak – Diamond badge on CodeChef', icon: FaFire, color: '#F77A08' },
  { value: '100', label: 'Active days badge on LeetCode', icon: FaTrophy, color: '#27AC07' },
  { value: '12+', label: 'Medals in school sports', icon: FaMedal, color: '#841C9D' },
];

export const certIcon = FaCertificate;
export const educationIcon = FaUniversity;
export const documentIcon = FaFileAlt;
export const leetcodeIcon = SiLeetcode;

// In dev, Vite proxies /api/chat to the Render API (see vite.config.js) to avoid CORS.
export const chatApiUrl = import.meta.env.DEV
  ? '/api/chat'
  : 'https://aman-ai-assistant-backed-1.onrender.com/response';
