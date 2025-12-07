
import { Project, Service, SectionId, SiteContent } from './types';

export const NAVIGATION_LINKS = [
  { label: 'Work', href: `#${SectionId.PORTFOLIO_SOCIAL}` },
  { label: 'Services', href: `#${SectionId.ABOUT}` },
  { label: 'Pricing', href: `#${SectionId.PRICING}` },
  { label: 'AI Lab', href: `#${SectionId.AI_LAB}` },
  { label: 'Contact', href: `#${SectionId.CONTACT}` },
];

export const INITIAL_SITE_CONTENT: SiteContent = {
  heroHeadline: 'Design at the <br />Speed of AI.',
  heroSubheadline: 'Fermediagh combines human intuition with artificial intelligence to craft hyper-relevant social content and brand identities for the digital age.',
  heroCta: 'View Portfolio',
  servicesTitle: 'Redefining capabilities.',
  servicesDescription: 'We don\'t just use tools; we build workflows. Our hybrid approach allows for unprecedented speed and stylistic versatility in content creation.',
  pricingTitle: 'Flexible Engagement.',
  pricingDescription: 'Whether you need a single campaign sprint or a full-service creative partner, we have a model that fits your velocity.',
  aiLabTitle: 'AI Concept Lab',
  aiLabDescription: 'Experience the speed of our ideation engine. Enter your brand details below to generate three avant-garde content directions instantly.',
  footerTitle: 'Let\'s build the future.',
  footerDescription: 'Ready to elevate your brand with AI-driven design? Reach out for a consultation or just to say hello.',
  contactEmail: 'hello@fermediagh.com'
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'AI Art Direction',
    description: 'Merging human creativity with generative algorithms to produce visuals that defy convention.',
    icon: 'Palette'
  },
  {
    id: 's2',
    title: 'Social Content',
    description: 'High-volume, high-quality asset generation tailored for engagement across Instagram, TikTok, and LinkedIn.',
    icon: 'Share2'
  },
  {
    id: 's3',
    title: 'Brand Identity',
    description: 'Future-proof branding systems built with scalability and digital-first adaptability in mind.',
    icon: 'Fingerprint'
  },
  {
    id: 's4',
    title: 'Motion & Animation',
    description: 'Immersive motion graphics and 3D environments that elevate your brand storytelling.',
    icon: 'Box'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  // AI Content
  {
    id: 'p1',
    title: 'Neon Drift',
    category: 'AI Content',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/neon1/600/800',
    description: 'Cyberpunk aesthetic campaign generated for an automotive brand.',
    tags: ['Generative', 'Future', 'Concept']
  },
  {
    id: 'p2',
    title: 'Ethereal Skin',
    category: 'AI Content',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/skin2/600/600',
    description: 'Surreal product photography generation for skincare.',
    tags: ['Product', 'Clean', 'Beauty']
  },
  
  // Photography
  {
    id: 'ph1',
    title: 'Urban Solitude',
    category: 'Photography',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/street/800/600',
    description: 'Street photography series capturing moments of silence in the city.',
    tags: ['Street', 'B&W', 'Moody']
  },
  {
    id: 'ph2',
    title: 'Golden Hour Portrait',
    category: 'Photography',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/portrait/600/800',
    description: 'Natural light editorial shoot for a fashion magazine.',
    tags: ['Portrait', 'Fashion', 'Warm']
  },

  // Photo Manipulation
  {
    id: 'pm1',
    title: 'Gravity Defied',
    category: 'Photo Manipulation',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/float/800/600',
    description: 'Composite imagery creating a world without physics.',
    tags: ['Surreal', 'Composite', 'Art']
  },
  {
    id: 'pm2',
    title: 'The Hybrid',
    category: 'Photo Manipulation',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/hybrid/600/800',
    description: 'Seamless blending of organic and mechanical textures.',
    tags: ['Sci-Fi', 'Texture', 'Dark']
  },

  // Graphic Design
  {
    id: 'gd1',
    title: 'Synapse Identity',
    category: 'Graphic Design',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/tech1/800/600',
    description: 'Complete visual identity system for a tech startup.',
    tags: ['Branding', 'Typography', 'Layout']
  },
  {
    id: 'gd2',
    title: 'Festival Poster Series',
    category: 'Graphic Design',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/poster/600/800',
    description: 'Typographic poster series for an electronic music festival.',
    tags: ['Print', 'Bold', 'Color']
  },

  // Animations
  {
    id: 'an1',
    title: 'Kinetic Type',
    category: 'Animations',
    mediaType: 'image', // In real app, this would be video
    imageUrl: 'https://picsum.photos/seed/motion/800/600',
    description: 'High-energy kinetic typography reel.',
    tags: ['Motion', 'After Effects', 'Type']
  },
  {
    id: 'an2',
    title: 'Logo Reveal',
    category: 'Animations',
    mediaType: 'image', // In real app, this would be video
    imageUrl: 'https://picsum.photos/seed/reveal/800/600',
    description: '3D logo animation with fluid simulations.',
    tags: ['3D', 'Fluid', 'Intro']
  },

  // Your Proposal
  {
    id: 'prop1',
    title: 'Strategic Vision 2024',
    category: 'Your Proposal',
    mediaType: 'image',
    imageUrl: 'https://picsum.photos/seed/proposal/800/600',
    description: 'Comprehensive design strategy deck for potential partnership.',
    tags: ['Strategy', 'Presentation', 'Concept']
  }
];
