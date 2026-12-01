export type Language = 'id' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number; // 0 - 100
  category: 'frontend' | 'backend' | 'mobile' | 'tools' | 'design' | 'database';
  icon?: string;
  yearsOfExp?: number;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  titleEn?: string;
  category: 'fullstack' | 'frontend' | 'backend' | 'mobile' | 'uiux' | 'other';
  description: string;
  descriptionEn?: string;
  fullDescription?: string;
  fullDescriptionEn?: string;
  image: string;
  screenshots?: string[];
  technologies: string[];
  featured?: boolean;
  demoUrl?: string;
  githubUrl?: string;
  completionDate?: string;
  highlights?: string[];
  highlightsEn?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  roleEn?: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  descriptionEn?: string;
  responsibilities?: string[];
  responsibilitiesEn?: string[];
  technologies?: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  degreeEn?: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  description?: string;
  descriptionEn?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialId?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  contentEn?: string;
  rating: number;
}

export interface PortfolioData {
  name: string;
  title: string;
  titleEn?: string;
  tagline: string;
  taglineEn?: string;
  bio: string;
  bioEn?: string;
  aboutText: string[];
  aboutTextEn?: string[];
  avatar: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  availability: 'available' | 'busy' | 'open_for_freelance';
  experienceYears: number;
  completedProjectsCount: number;
  happyClientsCount: number;
  socials: SocialLinks;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  certifications: CertificationItem[];
  testimonials: TestimonialItem[];
}
