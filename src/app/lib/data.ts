export interface Project {
  /** Its place on the projects page: /projects#slug */
  slug: string;
  title: string;
  period: string;
  description: string;
  href?: string;
  /** A few words, shown when someone points at it on the home page */
  short?: string;
  /** Listed on the home page */
  home?: boolean;
}

export const projects: Project[] = [
  {
    slug: "coup-online",
    title: "Coup Online",
    home: true,
    short: "A bluffing card game in the browser",
    period: "Feb 2026 – present",
    description:
      "Browser-based real-time implementation of the social deduction card game Coup. Real-time multiplayer architecture built on Server-Sent Events, with Firebase-backed game state synchronization.",
  },
  {
    slug: "gute-dinge-ki",
    title: "Gute Dinge KI",
    home: true,
    short: "Finds funding for charitable ideas",
    period: "Nov 2025 – present",
    description:
      "AI-powered platform that matches charitable project ideas with suitable funding foundations via a guided chat and hybrid search. Developed within TUM Social AI in partnership with Kulturator (Gute-Dinge-Stiftung).",
  },
  {
    slug: "movara",
    title: "Movara",
    home: true,
    short: "Sign-up for university sports",
    period: "Apr – Aug 2025",
    description:
      "Multi-sided web platform enabling university sports departments to offer events and students to register — customizable event management, Stripe payments, and third-party API integration. Built in the SEBA course at TUM.",
  },
  {
    slug: "online-ide-tum",
    title: "Online IDE @ TUM",
    period: "Oct 2024 – Jan 2025",
    description:
      "A web-based IDE developed for a university project at TUM, offering an interactive coding environment on a microservice architecture.",
  },
  {
    slug: "bachelor-thesis",
    title: "Bachelor Thesis",
    home: true,
    short: "Forest maps read by a neural network",
    period: "Mar – Aug 2024",
    description:
      "Semantic segmentation of forest maps using a custom deep learning model based on U-Net. Graded within a B.Sc. finished as third best graduate of the year.",
    href: "/Julian_Sibbing_Bachelor_Thesis.pdf",
  },
  {
    slug: "faster-optimizers",
    title: "Faster Optimizers",
    home: true,
    short: "Watch gradient descent find its way",
    period: "May – Jun 2024",
    description:
      "Tool for visualizing various gradient descent optimizers in real time — watch SGD, Momentum and Adam race across loss surfaces.",
  },
  {
    slug: "govlearn",
    title: "GovLearn",
    period: "Sep 2023 – Feb 2024",
    description:
      "Training recommendation platform that connects government employees with tailored training programs in the digital space, including a custom release pipeline via GitHub Actions.",
  },
  {
    slug: "this-website",
    title: "This Website",
    period: "Ongoing",
    description:
      "The site you are looking at — a home for my writing and projects, built with Next.js and Tailwind CSS.",
  },
];

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    company: "Lio",
    role: "Forward Deployed AI Engineer",
    location: "Munich",
    period: "Aug 2026 – present",
    bullets: ["Building agents and working directly with customers"],
  },
  {
    company: "Pactos",
    role: "Backend Engineer",
    location: "Munich",
    period: "Oct 2025 – Jan 2026",
    bullets: [
      "Built backend components as part of the Software Engineering & Applied AI Practical Course (TUM x Center for Software Engineering Excellence)",
      "Developed MVP features and iterated them into stable backend services",
    ],
  },
  {
    company: "Check24 Vergleichsportal GmbH",
    role: "Working Student Software Engineer",
    location: "Munich",
    period: "Jan 2025 – Jan 2026",
    bullets: [
      "Built and maintained Spring services connecting external banking partners to a comparison platform with hundreds of thousands of users",
      "Designed and implemented REST APIs in Java and Spring Boot",
      "Handled deployment and operations on Kubernetes",
    ],
  },
  {
    company: "best practice consulting AG",
    role: "Working Student in Software Development",
    location: "Münster",
    period: "Apr 2023 – Aug 2024",
    bullets: [
      "Designed and implemented business processes in SAP S/4HANA, including automated debt-collection handover and duplicate detection",
      "Built Fiori apps and OData interfaces used in client projects",
      "Collaborated directly with clients to understand requirements and translate them into technical solutions",
      "Led technical presentations and product demos for solutions I helped develop",
    ],
  },
  {
    company: "best practice consulting AG",
    role: "Intern in IT Consulting",
    location: "Münster",
    period: "Feb 2023 – Apr 2023",
    bullets: [
      "Designed and built an SAP product for managing tax exemption certificates, using ABAP OO, OData and SAP UI5",
    ],
  },
  {
    company: "University of Münster — Chair of Data Science",
    role: "Tutor, 'Mathematics for Economists'",
    location: "Münster",
    period: "Oct 2022 – Mar 2023",
    bullets: ["Led weekly tutorials", "Reviewed and discussed exercise sheets"],
  },
  {
    company: "University of Münster",
    role: "Teaching Assistant, Math Preparatory Course",
    location: "Münster",
    period: "Sep 2022",
    bullets: [
      "Presented mathematical content to over 30 participants as preparation for university studies",
    ],
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  location: string;
  period: string;
  details: string[];
}

export const education: EducationEntry[] = [
  {
    degree: "M.Sc. Computer Science (Exchange)",
    school: "Seoul National University",
    location: "Seoul, South Korea",
    period: "Mar 2026 – Jun 2026",
    details: [
      "Courses: Reinforcement Learning, Machine Learning in Bioinformatics, Korean Culture",
      "Exchange semester during M.Sc. Information Systems at TUM",
    ],
  },
  {
    degree: "M.Sc. Information Systems",
    school: "Technical University of Munich",
    location: "Munich",
    period: "Oct 2024 – present",
    details: ["Focus: Machine Learning, Software Engineering & Entrepreneurship"],
  },
  {
    degree: "B.Sc. Information Systems",
    school: "University of Münster",
    location: "Münster",
    period: "Oct 2021 – Sep 2024",
    details: ["GPA: 1.4 (German scale)", "Third best graduate of the year"],
  },
  {
    degree: "Abitur",
    school: "Alexander-Hegius-Gymnasium Ahaus",
    location: "Ahaus",
    period: "Aug 2013 – Jun 2021",
    details: ["GPA: 1.8 (German scale)", "Advanced courses: Mathematics and Computer Science"],
  },
];

export const achievements = [
  "1st place at START Hack Munich 2025, Lio challenge, with a realtime speech-to-text negotiation platform",
];

export const volunteering = [
  "TUM SOCIAL AI Club — Project Member",
  "WI-Net (Information Systems Network Münster) — Active member since 2021",
  "TUM Minga — Supporting international students in Munich through a buddy/mentoring program since March 2025",
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Backend", items: ["Java", "Spring Boot", "REST APIs", "SQL"] },
  { label: "Architecture", items: ["Microservices", "Distributed Systems", "API Integrations"] },
  { label: "DevOps", items: ["Kubernetes", "Docker", "CI/CD", "Git"] },
  { label: "Frontend", items: ["JavaScript", "React", "Next.js", "Angular"] },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  {
    label: "Machine Learning",
    items: ["Neural Networks", "Reinforcement Learning", "PyTorch", "TensorFlow"],
  },
  { label: "Languages", items: ["German (native)", "English (C1, TOEFL 108/120)"] },
];

export const email = "mail@juliansibbing.de";

export const urls = {
  github: "https://github.com/Mrjulss",
  linkedin: "https://www.linkedin.com/in/julian-sibbing/",
  email: `mailto:${email}`,
  cv: "/Julian_Sibbing_CV.pdf",
};
