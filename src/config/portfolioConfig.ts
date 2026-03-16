export const portfolioConfig = {
  header: {
    title: "SHILPA H / SOFTWARE ENGINEER",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    lines: ["Hi! I'm Shilpa.", "I craft interactive", "web experiences."],
    // subText: "I code [React, TypeScript, UI Engineering]",
    subText: "I code ",
    techs: ["React", "TypeScript", "JavaScript", "Python"],
    callToAction: "See My Work",
    callToAction2: "Download Resume",
    scrollTarget: "projects",
  },

  sections: {
    about: "About Me",
    projects: "Projects",
    skills: "Skills & Toolbox",
    contact: "Contact",
  },

  skillsTech: [
    {
      name: "React",
      color: "bg-teal-300",
      textColor: "text-white",
      size: "w-32 h-32",
      textSize: "text-lg",
    },
    {
      name: "JS",
      color: "bg-yellow-300",
      textColor: "text-black",
      size: "w-28 h-28",
      textSize: "text-2xl",
    },
    {
      name: "HTML/CSS",
      color: "bg-orange-300",
      textColor: "text-white",
      size: "w-24 h-24",
      textSize: "text-xs",
    },
    {
      name: "Python",
      color: "bg-blue-200",
      textColor: "text-black",
      size: "w-20 h-20",
      textSize: "text-sm",
    },
    {
      name: "Git",
      color: "bg-teal-200",
      textColor: "text-black",
      size: "w-16 h-16",
      textSize: "text-xs",
    },
  ],

  about: {
    description: `Frontend Engineer with 3+ years of experience building scalable web applications and developer tools.

Currently working as SDE-2 at HashedIn by Deloitte in Bengaluru, where I build modern frontend platforms using React, TypeScript and sometimes also develop APIs in the Backend.

I enjoy transforming complex problems into clean, performant and delightful user experiences.`,
    journey: [
      {
        icon: "🎓",
        title: "Computer Science Degree",
        subtitle: "B.E. Computer Science Engineering",
        meta: "2018 – 2022 • CGPA 8.01",
      },
      {
        icon: "💼",
        title: "Software Engineer at HashedIn",
        meta: "Started building scalable web applications",
        subtitle: " React • TypeScript • Redux",
      },
      {
        icon: "🛠️",
        title: "SDE-2 at HashedIn",
        meta: "Developer tools & enterprise platforms",
        subtitle: "React • TypeScript • APIs",
      },
      //   {
      //     icon: "⚛️",
      //     title: "Frontend Specialist",
      //     subtitle: "Interactive web & UI architecture",
      //     meta: "React • Three.js • Performance",
      //   },
    ],
  },

  skills: [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3"],
    },
    // {
    //   category: "3D & Interactive Web",
    //   items: ["Three.js", "React Three Fiber", "Drei", "WebGL"],
    // },
    {
      category: "Developer Tools",
      items: [
        "VS Code Extension Development",
        "Jira REST API",
        "Azure DevOps API",
      ],
    },
    {
      category: "Backend Knowledge",
      items: ["Java Spring", "REST APIs", "MySQL"],
    },
  ],

  projects: [
    {
      id: "iconForge",
      title: "IconForge",
      emoji: "✂️",
      tags: "frontend / react / canvas",
      description:
        "A powerful tool for extracting individual icons from sprite sheets and icon libraries. Upload your image, select detection mode, and download clean icons instantly.",
      cta: "View Project",
      route: "/icon-extractor",
    },

    // {
    //   id: "devWorkflow",
    //   title: "Developer Workflow Dashboard",
    //   emoji: "⚙️",
    //   tags: "react / typescript / api",
    //   description:
    //     "A developer productivity dashboard integrating Jira and Azure DevOps APIs to visualize project workflows, track tasks and streamline engineering operations.",
    //   cta: "Coming Soon",
    // },

    {
      id: "vscodeExtension",
      title: "VS Code Productivity Extension",
      emoji: "🧩",
      tags: "typescript / vscode api",
      description:
        "A Visual Studio Code extension designed to automate repetitive development tasks and improve developer productivity through custom commands and workflow integrations.",
      cta: "Coming Soon",
    },

    // {
    //   id: "threejsPortfolio",
    //   title: "Interactive 3D Portfolio",
    //   emoji: "🧊",
    //   tags: "threejs / react-three-fiber / webgl",
    //   description:
    //     "An immersive 3D portfolio experience built with React Three Fiber featuring interactive environments, animated scenes and modern web graphics.",
    //   cta: "Project Overview",
    // },

    {
      id: "aiDevAssistant",
      title: "AI Developer Assistant",
      emoji: "🤖",
      tags: "react / ai / api",
      description:
        "A web interface integrating AI-powered assistance to automate development workflows and improve productivity through intelligent suggestions.",
      cta: "Coming Soon",
    },
  ],

  contact: {
    message:
      "Interested in collaborating or discussing opportunities? Feel free to reach out.",
    email: "shilpaharithsa6@gmail.com",
    github: "https://github.com/chilli2k",
    linkedin: "https://www.linkedin.com/in/shilpa-harithsa/",
  },

  footer: {
    author: "Made with ❤️ by Shilpa Harithsa",
    copyright: "© 2026 All rights reserved",
  },
};
