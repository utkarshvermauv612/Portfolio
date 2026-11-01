import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    title: "Netflix Clone",
    slug: "netflix-clone",
    description:
      "Modern streaming platform interface focused on seamless user experience, dark editorial hierarchy, and responsive media streaming UI.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    thumbnail: "/projects/Netflix.png",
    gallery: ["/projects/Netflix.png"],
    githubUrl: "https://github.com/utkarshankuruv6125-glitch/Clones/tree/main/NetflixClone",
    liveUrl: null,
    featured: true,
    status: "completed",
    year: "2024",
    role: "Frontend Developer",
    category: "web",
    overview:
      "A pixel-accurate frontend replication of the Netflix streaming web platform interface. Built to master dark-theme visual styling, multi-row media carousels, responsive media cards, and authentic media streaming UI patterns using native modern Web standards.",
    features: [
      "Responsive hero banner with smooth call-to-action buttons",
      "Dynamic movie category rows with horizontal scroll navigation",
      "Interactive media cards with hover expansion effects",
      "FAQ accordion component built with modular vanilla JavaScript",
      "Authentic Netflix dark theme palette (#141414 background with signature red accents)",
      "Cross-device mobile and desktop responsive layout",
    ],
    approach:
      "Engineered using semantic HTML5 tags and modern CSS Flexbox / CSS Grid structures to ensure high performance without external layout framework overhead. JavaScript was used to manage UI interactions including interactive FAQ accordions and smooth scrolling behavior.",
    challenges: [
      "Replicating smooth multi-row scroll performance across different viewport widths",
      "Ensuring sharp image typography overlay without sacrificing text contrast",
    ],
  },
  {
    title: "WizardZ Agency",
    slug: "wizardz-agency",
    description:
      "Digital agency landing page featuring bold typography, service-first layout grids, and high-impact digital agency presentation.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    thumbnail: "/projects/WizardZ.png",
    gallery: ["/projects/WizardZ.png"],
    githubUrl: "https://github.com/utkarshankuruv6125-glitch/My-Projects/tree/main/WizardZ",
    liveUrl: null,
    featured: true,
    status: "completed",
    year: "2024",
    role: "UI/UX Designer & Developer",
    category: "web",
    overview:
      "An agency portfolio and service landing page designed with striking typography, structured visual hierarchy, and clean modular card sections. Designed to reflect the identity of a modern creative studio.",
    features: [
      "Bold display typography hierarchy for maximum visual engagement",
      "Structured service offering breakdown with visual tags",
      "Interactive client showcase grid with hover state transitions",
      "Minimal contact section layout with subtle micro-interactions",
      "Fluid viewport scaling for mobile, tablet, and widescreen monitors",
    ],
    approach:
      "Focused heavily on editorial visual structure. High-contrast typography choices were paired with structured padding tokens to yield an airy, high-end agency layout feel.",
    challenges: [
      "Balancing bold headline scaling with small viewport line heights",
      "Maintaining alignment consistency across asymmetric card components",
    ],
  },
  {
    title: "Agency.ai Website",
    slug: "agency-ai",
    description:
      "A complete responsive agency interface crafted with React, featuring component-driven architecture and smooth interactive flows.",
    technologies: ["HTML5", "CSS3", "React"],
    thumbnail: "/projects/agencyAi.png",
    gallery: ["/projects/agencyAi.png"],
    githubUrl: "https://github.com/utkarshankuruv6125-glitch/My-Projects/tree/main/Agency.ai",
    liveUrl: null,
    featured: true,
    status: "completed",
    year: "2024",
    role: "Frontend Engineer",
    category: "web",
    overview:
      "A modern digital agency web application crafted using React components. Demonstrates component reusability, state management for interactive tabs, and a modern AI-agency aesthetic.",
    features: [
      "Component-driven React architecture for scalable layout modularity",
      "Interactive service selector with dynamic view switching",
      "Sleek futuristic UI styling with refined dark tone gradients",
      "Responsive hero section with highlighted value propositions",
      "Mobile navigation drawer with smooth open/close triggers",
    ],
    approach:
      "Structured into clean React sub-components (Navbar, Hero, Services, Portfolio, Contact) to promote reusable code patterns and predictable UI updates.",
    challenges: [
      "Managing clean state flow between layout navigation and interactive tab sections",
      "Ensuring fast render times across complex nested component trees",
    ],
  },
  {
    title: "Shoes Advertisement",
    slug: "shoes-advertisement",
    description:
      "High-impact product landing page layout featuring strong visual branding, dynamic product callouts, and campaign-level visual hierarchy.",
    technologies: ["HTML5", "CSS3", "Design"],
    thumbnail: "/projects/Shoesad.png",
    gallery: ["/projects/Shoesad.png"],
    githubUrl: "https://github.com/utkarshankuruv6125-glitch/My-Projects/tree/main/ShoesAd",
    liveUrl: null,
    featured: false,
    status: "completed",
    year: "2024",
    role: "UI Designer & Developer",
    category: "design",
    overview:
      "A product showcase landing page built around footwear campaign marketing. Features directional typography, dramatic angle backgrounds, and focal-point product positioning.",
    features: [
      "Dramatic visual product focal point with depth positioning",
      "Dynamic color accents matched to shoe design aesthetics",
      "Specification callout tags highlighting materials and performance",
      "Call-to-action purchase triggers with responsive button states",
      "Optimized layout hierarchy for commercial conversion landing pages",
    ],
    approach:
      "Designed with high visual contrast in mind, using CSS clip-paths and absolute depth overlays to make the product pop off the screen like a print ad.",
    challenges: [
      "Maintaining product image ratio across various screen resolution bounds",
      "Aligning background accent geometries with dynamic foreground text elements",
    ],
  },
];