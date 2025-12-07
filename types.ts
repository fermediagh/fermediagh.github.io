
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  tags: string[];
  mediaType?: 'image' | 'video';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteContent {
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  servicesTitle: string;
  servicesDescription: string;
  pricingTitle: string;
  pricingDescription: string;
  aiLabTitle: string;
  aiLabDescription: string;
  footerTitle: string;
  footerDescription: string;
  contactEmail: string;
}

export enum SectionId {
  HERO = 'hero',
  ABOUT = 'about',
  PORTFOLIO_SOCIAL = 'portfolio-social',
  PORTFOLIO_BRAND = 'portfolio-brand',
  PRICING = 'pricing',
  AI_LAB = 'ai-lab',
  CONTACT = 'contact',
}

export type AdminView = 'login' | 'dashboard' | 'editor';

export interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  logoUrl: string | null;
  setLogoUrl: (url: string | null) => void;
  siteContent: SiteContent;
  setSiteContent: (content: SiteContent) => void;
}
