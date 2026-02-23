export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Projects Completed", value: 25, suffix: "+" },
  { label: "Happy Clients", value: 15, suffix: "+" },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  techStack: string[];
  thumbnail: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: "background-remover",
    title: "Background Remover – AI-Powered Image Segmentation Web App",
    description:
       "An AI-powered web application that automatically removes backgrounds from images with a focus on accuracy and ease of use. The system processes uploaded images using computer vision models to generate clean cutouts, allowing users to preview results in real time and download outputs without technical complexity.",
    shortDescription: "AI-powered background removal with real-time preview and batch processing.",
    techStack: ["Python", "Flask", "OpenCV", "RMBG 1.4", "HTML", "CSS", "JavaScript"],

    thumbnail: "/images/projects/background-remover/thumbnail.png",
    githubUrl: "https://github.com/Gokul345/Background_Remover.git",
  },
  {
    id: "Password-Manager",
    title: "Password Manager – Secure & Intuitive Digital Vault",
    description:
      "A secure password management application that allows users to store and manage their credentials in an encrypted vault. The system features user authentication, encrypted storage, and a user-friendly interface for adding, editing, and retrieving passwords. It emphasizes security best practices while providing a seamless user experience.",
    shortDescription: "Secure password management with encrypted storage and intuitive interface.",
    techStack: ["Python", "Flask", "SQL", "HTML", "CSS", "JavaScript", "Cryptography Libraries"],
    thumbnail: "/images/projects/password-manager/thumbnail.png",    
    githubUrl: "https://github.com/Gokul345/Password-Manager.git",
  },
{
  id: "smarttimesheet",
  title: "Smart Time Sheet Management System",
  description:
    "Smart Timesheet (STS) is a modern, role-based workforce management platform designed for structured time tracking and leave management. Employees log real-time work hours against assigned projects through secure individual access, while managers streamline approvals using a transparent and accountable review workflow. Leadership maintains complete visibility and administrative control over time logs, leave policies, projects, jobs, and clients. The system centralizes operations, improves accountability, and enables data-driven decision-making across the organization.",
  shortDescription: "Role-based time tracking and leave management system.",
    techStack: ["Next.js", "Socket.io", "MongoDB", "Redis", "AWS S3"],
    thumbnail: "images/projects/Sts/thumbnail.png",
    githubUrl: "https://github.com/Gokul345/",
  },
  {
    id: "ecommerce-price-comparison",
    title: "E-COMMERCE PRICE COMPARISON WEBSITE",
    description:
      "Designed a modern web application in Figma to aggregate product offers, coupons, and real-time price comparisons across multiple e-commerce platforms. Focused on creating an intuitive user experience with clean information hierarchy, responsive layouts, and conversion-driven UI components. Conducted structured wireframing, prototyping, and design system planning to ensure usability, scalability, and seamless cross-device performance.",
    shortDescription: "E-commerce price comparison platform with real-time data aggregation and user-friendly design.",
    techStack: ["React", "Node.js", "GraphQL", "PostgreSQL", "Docker"],
    thumbnail: "images/projects/ecommerce/thumbnail.jpg",
    githubUrl: "https://github.com/Gokul345/",
  },
];

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "layout",
    skills: [
      { name: "Python", level: 95 },
      { name: "Sql", level: 90 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    title: "Data Visualization",
    icon: "server",
    skills: [
      { name: "Power BI", level: 88 },
      { name: "Tableau", level: 82 },
      { name: "Looker", level: 85 },
      { name: "Excel", level: 90 },
  
    ],
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Figma", level: 80 },
      { name: "Behance", level: 82 },
    ],
  },
  
];

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    title: "Software Developer",
    company: "Cybervault Innovation & Technologies",
    period: "2024 - Present",
    description:
      "Developing and maintaining scalable web applications using Python, Flask, HTML, and CSS.Engineered a secure Password Vault system with encrypted credential storage",
    highlights: [
    "Built and deployed an AI-powered image background removal system using Flask",
  "Developed modular backend APIs and responsive frontend interfaces",
  "Optimized application performance and improved system reliability",
  "Collaborated in structured development workflows with version control and testing",
  "Implemented authentication, authorization, and protected session handling",
  "Designed RESTful APIs for secure password management operations",
  "Focused on data protection, input validation, and system reliability"
,
    ],
  },
  
];

export interface Education {
  degree: string;
  institution: string;
  period: string;
  certification?: string;
}

export const education: Education[] = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Kathir College Of Engineering",
    period: "2020 - 2024",
  },
  {
    degree: "Computer science with mathsematics(HSS)",
    institution: "Sri baldevdas kikani vidhya mandir hr sec school",
    period: "2020",
    
  },
 
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/Gokul345", icon: "github" },
  { label: "LinkedIn", href: "http://linkedin.com/in/gokula-krishnan-v-28a61a260", icon: "linkedin" },
];
