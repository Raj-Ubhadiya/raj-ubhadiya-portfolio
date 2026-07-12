export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  techStack: string[];
  responsibilities: string[];
  achievements?: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description?: string;
  type: 'stat' | 'certification' | 'competition';
  value?: string;
}
