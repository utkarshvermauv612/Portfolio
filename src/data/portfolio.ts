export const personalInfo = {
  name: "Utkarsh Verma",
  firstName: "Utkarsh",
  lastName: "Verma",
  initials: "UV",
  title: "Frontend Developer & UI/UX Designer",
  shortRole: "Creative Frontend Engineer",
  tagline: "I create beautiful, functional, and user-friendly digital experiences.",
  introduction:
    "I am a fresher growing in web development, bringing ideas to life through clean code and thoughtful design.",
  bio: [
    "Hi, I'm Utkarsh Verma, a passionate and creative UI/UX Designer and Frontend Developer based in Barabanki, Uttar Pradesh, India.",
    "I'm currently a B.Tech Information Technology student, where I've developed a deep interest in designing intuitive and visually appealing user interfaces that bring ideas to life on the web.",
    "I'm focused on modern web design, responsive layouts, and interactive user experiences that blend visual aesthetics with reliable frontend engineering.",
    "Right now, I am refining my craft across modern React frameworks, interactive GSAP animations, spatial design tools like Figma, and full-stack API integration.",
  ],
  location: "Barabanki, Uttar Pradesh, India",
  education: {
    degree: "B.Tech in Information Technology",
    status: "Currently Pursuing",
    focus: "Web Technologies, User Experience Design & Software Systems",
  },
  status: "Available for Freelance & Entry-Level Roles",
  availability: "Immediate",
  contact: {
    email: "utkarsh.ankuruv6125@gmail.com",
    phone: "+91 9264901694",
    phoneFormatted: "+91 9264901694",
    location: "Barabanki, Uttar Pradesh, India",
  },
  social: {
    github: "https://github.com/utkarshvermauv612",
    githubProjects: "https://github.com/utkarshankuruv6125-glitch",
    linkedin: "https://www.linkedin.com/in/utkarsh-verma-242230382/",
    whatsapp: "https://wa.me/9264901694",
    resume: "https://drive.google.com/drive/u/0/folders/1XKZQFHaDMex1sFE_Y-k7TE6nItLg_TD_",
  },
  theme: {
    bg: "#0B0C10",
    bgSecondary: "#12141A",
    surface: "#191C24",
    primaryText: "#F5F5F5",
    secondaryText: "#A1A1AA",
    accentOrange: "#FF7138",
    accentPurple: "#8B5CF6",
  },
} as const;

export const skillsCategories = [
  {
    title: "Frontend Development",
    slug: "frontend",
    description: "Building responsive, modern, and high-performance interfaces.",
    skills: [
      { name: "HTML5", level: "Core", icon: "Code2" },
      { name: "CSS3", level: "Advanced", icon: "Layout" },
      { name: "JavaScript", level: "ES6+", icon: "FileCode2" },
      { name: "GSAP", level: "Animations", icon: "Zap" },
      { name: "React / Next.js", level: "Frameworks", icon: "Atom" },
      { name: "Tailwind CSS", level: "Styling", icon: "Paintbrush" },
    ],
  },
  {
    title: "UI / UX Design",
    slug: "design",
    description: "Creating intuitive visual hierarchies and user interfaces.",
    skills: [
      { name: "Figma", level: "Interface Design", icon: "Figma" },
      { name: "Affinity", level: "Vector & Photo", icon: "Layers" },
      { name: "Wireframing", level: "Prototyping", icon: "Grid" },
      { name: "Responsive Systems", level: "Layouts", icon: "Monitor" },
    ],
  },
  {
    title: "Creative Tools",
    slug: "creative",
    description: "Motion graphics, post-production, and digital media.",
    skills: [
      { name: "Adobe Premiere Pro", level: "Video Editing", icon: "Video" },
      { name: "Adobe After Effects", level: "Motion Graphics", icon: "Sparkles" },
    ],
  },
] as const;

export const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building clean, performant, and responsive websites using modern HTML, CSS, JavaScript, React, and Next.js with strong engineering practices.",
    tags: ["Responsive Design", "Clean Code", "Next.js", "Performance"],
    icon: "Code",
  },
  {
    number: "02",
    title: "UI / UX Design",
    description:
      "Designing clean, human-centered digital interfaces that balance sleek visual polish with seamless navigation and brand expression.",
    tags: ["Figma", "Wireframes", "Design Systems", "Prototypes"],
    icon: "Palette",
  },
  {
    number: "03",
    title: "Website Improvements",
    description:
      "Upgrading existing websites with improved layouts, device responsiveness, fluid motion animations, and accessible frontend fixes.",
    tags: ["Mobile Optimization", "GSAP Animations", "Layout Fixes", "UX Audit"],
    icon: "Maximize",
  },
] as const;

export const journeyTimeline = [
  {
    period: "Present",
    title: "B.Tech in Information Technology",
    organization: "Information Technology Department",
    type: "education",
    description:
      "Building a solid academic foundation in software systems, database engineering, computer networks, and algorithmic problem-solving while focusing heavily on modern web engineering.",
    milestones: [
      "Specializing in web user interface design and modern JavaScript ecosystems",
      "Building personal and client-focused digital prototypes",
    ],
  },
  {
    period: "Skill Building",
    title: "Deep Dive into Frontend Architecture",
    organization: "Self-Driven Mastery",
    type: "learning",
    description:
      "Mastered core web fundamentals (HTML5, CSS3, ES6+ JavaScript) and transitioned into advanced web animation libraries like GSAP and modern React frameworks.",
    milestones: [
      "Built multiple web clones and digital agency landing pages",
      "Explored responsive grid layouts, Flexbox systems, and CSS animation",
    ],
  },
  {
    period: "Design Exploration",
    title: "UI/UX & Creative Tools",
    organization: "Figma, Affinity & Adobe Creative Suite",
    type: "design",
    description:
      "Expanded skill set into digital product design using Figma and Affinity, while crafting high-impact video edits and motion graphics with Premiere Pro and After Effects.",
    milestones: [
      "Created interface prototypes and design system wireframes",
      "Combined visual aesthetics with clean frontend execution",
    ],
  },
] as const;