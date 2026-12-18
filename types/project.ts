export type ProjectCategory = 'ecommerce' | 'mobile' | 'landing' | 'saas' | 'medical' | 'deep-tech';

export type ProjectSandboxType =
  | 'bilingual-store'
  | 'mobile-sim'
  | 'kpi-customizer'
  | 'medical-3d'
  | 'b2b-funnel'
  | 'hybrid-search'
  | 'focus-lock';

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  category?: ProjectCategory;
  deliverableType?: string;
  badge?: string;
  metric?: string;
  timeline?: string;
  role?: string;
  status?: string;
  is_team?: boolean;
  description: string;
  longDescription: string;
  technologies: string[];
  screenshots: string[];
  githubUrl?: string;
  liveUrl?: string;
  architectureNotes?: string;
  challenges?: string;
  sandboxType?: ProjectSandboxType;
  featured: boolean;
  ar?: {
    title: string;
    shortTitle?: string;
    deliverableType?: string;
    badge?: string;
    metric?: string;
    description: string;
    longDescription: string;
    architectureNotes?: string;
    challenges?: string;
  };
}
