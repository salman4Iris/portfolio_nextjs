/**
 * SITE METADATA & CONFIGURATION
 * Global site settings and profile information
 * ES6+ strict TypeScript with readonly properties
 */

import type { SiteMetadata, NavigationItem } from '@/types';

export const SITE_METADATA: SiteMetadata = {
  title: 'Salman Khan | AI Frontend Engineer',
  description:
    'AI frontend engineer with 9+ years of experience building React, Next.js, and Angular product interfaces for Agentic AI, RAG pipelines, conversational AI, enterprise dashboards, and complex data systems.',
  author: 'Salman Khan',
  email: 'khansalman752@gmail.com',
  location: 'Mumbai, Maharashtra, India',
  timezone: 'IST (UTC+5:30)',
  profileImage: '/SalmanPhotoPassportSize.jpeg',
  resumeLink: '/Salman-React_Angular.pdf',
  fullStackResumeLink: '/SalmanWithProjectLatest.pdf',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/salman-khan-a62ab2a2/',
    github: 'https://github.com/salman4code',
    twitter: undefined,
    email: 'khansalman752@gmail.com',
  },
};

/**
 * NAVIGATION ITEMS
 * Main navigation menu configuration
 */
export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    isExternal: false,
  },
  {
    id: 'about',
    label: 'About',
    href: '/#about',
    isExternal: false,
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '/#projects',
    isExternal: false,
  },
  {
    id: 'experience',
    label: 'Experience',
    href: '/#experience',
    isExternal: false,
  },
  {
    id: 'skills',
    label: 'Skills',
    href: '/#skills',
    isExternal: false,
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '/#blog',
    isExternal: false,
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/#contact',
    isExternal: false,
  },
];

/**
 * ABOUT SECTION CONTENT
 * Comprehensive about/profile information
 */
export const ABOUT_CONTENT: Readonly<{
  title: string;
  subtitle: string;
  bio: string;
  highlights: readonly string[];
}> = {
  title: 'AI Frontend Engineer',
  subtitle: 'Building observable, human-centered interfaces for agentic AI and enterprise products',
  bio: 'I am an AI frontend engineer with 9+ years of experience across FinTech, EdTech, logistics, and e-commerce. My biggest achievements include rebuilding the MyGlamm mobile website from scratch during its migration to React, building the HiSET AI chatbot, and creating the OneView and REMS UIs from scratch. I specialize in React, Next.js, TypeScript, conversational interfaces, and data-rich dashboards.',
  highlights: [
    'Frontend architecture with React.js, Next.js, Angular, Redux, TypeScript, and React Flow',
    'Agentic AI engineering with RAG pipelines, AWS Bedrock, Claude, MCP, and conversational AI experiences',
    'Full-stack delivery with FastAPI, Node.js, Express.js, Python, Java, and SQL/NoSQL databases',
    'Enterprise financial platforms for regulatory execution, trade dashboards, and compliance',
    'Modernization of large-scale e-commerce products from Angular Universal to React and Next.js',
    'Performance engineering across SSR, AMP, Web Vitals, analytics, and high-density dashboards',
    'Mentoring developers through component architecture, code reviews, Jest, and TDD',
    'Backend collaboration with Node.js, Express.js, Python tooling, Java, and SQL/NoSQL databases',
  ],
};

/**
 * FOOTER TEXT
 * Footer copyright and information
 */
export const FOOTER_TEXT: Readonly<{
  copyright: string;
  madeWith: string;
}> = {
  copyright: `© ${new Date().getFullYear()} Salman Khan. All rights reserved.`,
  madeWith: 'Crafted with Next.js, React, TypeScript, and Tailwind CSS',
};
