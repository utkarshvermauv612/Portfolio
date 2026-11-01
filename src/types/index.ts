export interface Project {
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  thumbnail: string;
  gallery: string[];
  githubUrl: string;
  liveUrl: string | null;
  featured: boolean;
  status: "completed" | "in-progress" | "archived";
  year: string;
  role: string;
  overview: string;
  features: string[];
  approach: string;
  challenges: string[];
  category: "web" | "design" | "experiment";
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "read" | "replied" | "spam";
  createdAt: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}