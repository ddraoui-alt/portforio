/**
 * Portfolio data configuration
 * Update this file with your personal information, education, experience, and projects
 */

export const portfolio = {
  // Personal Information
  personal: {
    name: "Douae Draoui",
    title: "Ingénieur en Développement Web",
    email: "d.draoui@esisa.ac.ma",
    phone: "+212 6XX XXX XXX", // Update with your phone if desired
    location: "Rabat, Maroc",
    bio: "Futur ingénieur passionné par le développement web moderne (Next.js, Astro) et l'architecture des systèmes. J'ai de l'expérience dans la création d'applications de gestion et la manipulation de données statistiques.",
    shortBio:
      "Développeur web full-stack | Passionné par l'innovation technologique",
  },

  // Social Links
  social: {
    github: "https://github.com/ddraoui-alt",
    linkedin: "https://www.linkedin.com/in/douae-draoui-b8b97239a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    twitter: "https://twitter.com", // Update or remove
    portfolio: "https://douae-portfolio.vercel.app",
  },

  // Education Section
  education: [
    {
      school: "École Supérieure d'Informatique et d'Analyse des Systèmes (ESISA)",
      degree: "Licence en Ingénierie Informatique",
      field: "Informatique",
      year: "2023 - 2026",
      description:
        "Formation fondamentale en ingénierie informatique, couvrant les systèmes, les réseaux, et le développement logiciel.",
    },
  ],

  // Experience Section
  experience: [
    {
      company: "Projets Académiques",
      position: "Développeur / Chercheur",
      period: "2023 - Présent",
      description:
        "Développement d'applications de gestion d'étudiants et systèmes d'information.",
      achievements: [
        "Conception d'une application de gestion d'étudiants avec Next.js et Supabase",
        "Développement de systèmes de gestion d'employés en C et Python",
        "Manipulation et analyse de données statistiques",
      ],
    },
  ],

  // Skills Section
  skills: [
    {
      category: "Frontend",
      items: ["Astro", "Next.js", "React", "TypeScript", "Tailwind CSS", "HTML/CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Python", "PostgreSQL", "Supabase", "REST APIs"],
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "Vercel", "Docker", "GitHub", "VS Code"],
    },
    {
      category: "Autres",
      items: ["C", "Algorithmic Problem Solving", "UI/UX Design Basics"],
    },
  ],

  // Projects Section
  projects: [
    {
      title: "Application de Gestion d'Étudiants",
      description:
        "Plateforme complète de gestion d'étudiants avec authentification, gestion de cours et suivi des notes.",
      technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/ddraoui-alt/student-management",
      github: "https://github.com/ddraoui-alt/student-management",
      image: "https://via.placeholder.com/400x300",
      featured: true,
    },
    {
      title: "Système de Gestion d'Employés",
      description:
        "Application console pour gérer les données des employés, incluant CRUD complet et recherche avancée.",
      technologies: ["C", "Structures de Données", "File I/O"],
      link: "https://github.com/ddraoui-alt/employee-management",
      github: "https://github.com/ddraoui-alt/employee-management",
      image: "https://via.placeholder.com/400x300",
      featured: false,
    },
    {
      title: "Portfolio Personnel",
      description:
        "Portfolio personnel construite avec Astro, présentant des projets et compétences avec design minimaliste.",
      technologies: ["Astro", "TypeScript", "Tailwind CSS", "Vercel"],
      link: "https://douae-portfolio.vercel.app",
      github: "https://github.com/ddraoui-alt/portforio",
      image: "https://via.placeholder.com/400x300",
      featured: true,
    },
  ],

  // Certifications & Achievements
  achievements: [
    {
      title: "Contributeur GitHub",
      description: "Contribuer régulièrement au développement open-source",
    },
    {
      title: "Déploiement sur Vercel",
      description: "Maîtrise du déploiement automatisé et CI/CD",
    },
  ],
};
