export const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal developer portfolio built with Next.js, Tailwind CSS, and PostgreSQL to showcase projects, technical skills, and experience.",
    problem:
      "Needed a central, fast-loading hub to present my engineering work, project links, and contact details clearly to recruiters and collaborators.",
    built:
      "Designed and deployed a responsive portfolio site with project showcases, structured metadata, and PostgreSQL-backed data support.",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Vercel"],
    highlight:
      "Overcame component import/export and TypeScript type mismatches during layout refinement to ship a clean production build on Vercel.",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL", "Portfolio"],
    screenshot: "/assets/images/portfolio.png",
    github: "https://github.com/mercy-mwai/njoki-portfolio",
    demo: "https://njoki-portfolio.vercel.app/",
  },
  {
    title: "Promptopia",
    description:
      "A full-stack AI prompt discovery and sharing web app built with Next.js, MongoDB, and Tailwind CSS.",
    problem:
      "Users looking for effective AI prompts often have to search scattered threads without an easy way to browse by tag, copy prompts, or manage their own collection.",
    built:
      "Built a web application where users can discover, create, edit, delete, and filter prompts by tag or search query backed by MongoDB.",
    stack: ["Next.js", "MongoDB", "Tailwind CSS"],
    highlight:
      "Structured flexible document schemas in MongoDB to support tag-based prompt filtering and user-owned CRUD workflows.",
    tags: ["Next.js", "MongoDB", "Tailwind CSS", "AI Prompts"],
    screenshot: "/assets/images/promptopia.png",
    github: "https://github.com/mercy-mwai/promptopia-2",
    demo: "https://promptopia-2-seven.vercel.app/",
  },
  {
    title: "E-commerce App",
    description:
      "An online storefront built with React and Firebase featuring product browsing, cart state, and hosted deployment.",
    problem:
      "Small retail workflows benefit from a responsive online catalog and cart experience without setting up and managing a separate backend server from scratch.",
    built:
      "Created an interactive React storefront integrated with Firebase services and deployed on Firebase Hosting.",
    stack: ["React", "Firebase", "Firebase Hosting"],
    highlight:
      "Configured client-side state and Firebase hosting routing so product views and live demos load reliably across sessions.",
    tags: ["React", "Firebase", "E-Commerce", "Web App"],
    screenshot: "/assets/images/ecommerce.png",
    github: "https://github.com/mercy-mwai/e-commerce",
    demo: "https://e-commerce-1b015.web.app/",
  },
  {
    title: "Milavi Events",
    description:
      "An event discovery and booking web platform built with Next.js, Supabase, and Resend with custom domain deployment.",
    problem:
      "Event organizers and attendees need a straightforward way to browse events, submit bookings, and receive reliable confirmation updates without manual tracking.",
    built:
      "Built and deployed a Next.js event booking platform backed by Supabase for data storage, Resend for email notifications, and custom DNS hosting.",
    stack: ["Next.js", "Supabase", "Resend", "Vercel"],
    highlight:
      "Configured Supabase persistence, Resend booking notifications, and custom domain DNS routing for a live production launch.",
    tags: ["Next.js", "Supabase", "Resend", "Events"],
    screenshot: "/assets/images/milavi.png",
    github: "https://github.com/mercy-mwai/milavi-events",
    demo: "https://milavit.com",
  },
  {
    title: "Digital Sanctuary",
    status: "In Progress",
    description:
      "A personal journaling, study planning, and reflection archive workspace currently in active development.",
    problem:
      "Needed a dedicated space to organize daily reflections, plan study sessions, and track personal growth instead of scattering notes across tools.",
    built:
      "Built the dashboard interface with daily, weekly, and monthly entry counters along with navigation for My Journal, Study Planner, and Archive.",
    stack: ["Next.js", "Laravel", "Tailwind CSS", "TypeScript"],
    highlight:
      "Resolved date-based entry query parameters and type mismatches across the dashboard data-fetching layer.",
    tags: ["Next.js", "Laravel", "Tailwind CSS", "In Progress"],
    // Renamed: no spaces in file names
    screenshot: "/assets/images/digital-sanctuary.jpeg",
    github: "https://github.com/mercy-mwai/diary-of-njoki",
    demo: null,
  },
];