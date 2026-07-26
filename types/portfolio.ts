export interface Skill {
  name: string;
  category: 'Programming' | 'Data Analytics' | 'Libraries' | 'Machine Learning' | 'Databases' | 'Tools' | 'Learning';
  icon?: string;
  level?: 'Advanced' | 'Proficient' | 'Intermediate' | 'Learning';
  description?: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  solutionArchitecture: string[];
  keyFindings: string[];
  businessImpact: string[];
  metrics: { label: string; value: string }[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  category: 'Data Analytics' | 'Machine Learning' | 'IoT & Embedded Systems' | 'Generative AI';
  technology: string[];
  featured: boolean;
  githubUrl?: string;
  liveDemoUrl?: string;
  image?: string;
  caseStudy: ProjectCaseStudy;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  highlights: string[];
  coursework: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  badge: 'Gold' | 'Silver' | 'Certified';
  date?: string;
  verifyUrl: string;
  skills: string[];
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  value: number;
  suffix: string;
  description: string;
  iconName: string;
}

export interface GithubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
  updatedAt: string;
  topics: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}
