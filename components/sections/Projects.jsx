// "use client";
// import React from "react";
// import { motion } from "framer-motion";

// export const projects = [
//   {
//     title: "Portfolio Website",
//     description:
//       "A personal developer portfolio built with Next.js, Tailwind CSS, and PostgreSQL to showcase projects, technical skills, and experience.",
//     problem:
//       "Needed a central, fast-loading hub to present my engineering work, project links, and contact details clearly to recruiters and collaborators.",
//     built:
//       "Designed and deployed a responsive portfolio site with project showcases, structured metadata, and PostgreSQL-backed data support.",
//     stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Vercel"],
//     highlight:
//       "Overcame component import/export and TypeScript type mismatches during layout refinement to ship a clean production build on Vercel.",
//     tags: ["Next.js", "Tailwind CSS", "PostgreSQL", "Portfolio"],
//     screenshot: "/assets/images/portfolio.png",
//     github: "https://github.com/mercy-mwai/njoki-portfolio",
//     demo: "https://njoki-portfolio.vercel.app/",
//   },
//   {
//     title: "Promptopia",
//     description:
//       "A full-stack AI prompt discovery and sharing web app built with Next.js, MongoDB, and Tailwind CSS.",
//     problem:
//       "Users looking for effective AI prompts often have to search scattered threads without an easy way to browse by tag, copy prompts, or manage their own collection.",
//     built:
//       "Built a web application where users can discover, create, edit, delete, and filter prompts by tag or search query backed by MongoDB.",
//     stack: ["Next.js", "MongoDB", "Tailwind CSS"],
//     highlight:
//       "Structured flexible document schemas in MongoDB to support tag-based prompt filtering and user-owned CRUD workflows.",
//     tags: ["Next.js", "MongoDB", "Tailwind CSS", "AI Prompts"],
//     screenshot: "/assets/images/promptopia.png",
//     github: "https://github.com/mercy-mwai/promptopia-2",
//     demo: "https://promptopia-2-seven.vercel.app/",
//   },
//   {
//     title: "E-commerce App",
//     description:
//       "An online storefront built with React and Firebase featuring product browsing, cart state, and hosted deployment.",
//     problem:
//       "Small retail workflows benefit from a responsive online catalog and cart experience without setting up and managing a separate backend server from scratch.",
//     built:
//       "Created an interactive React storefront integrated with Firebase services and deployed on Firebase Hosting.",
//     stack: ["React", "Firebase", "Firebase Hosting"],
//     highlight:
//       "Configured client-side state and Firebase hosting routing so product views and live demos load reliably across sessions.",
//     tags: ["React", "Firebase", "E-Commerce", "Web App"],
//     screenshot: "/assets/images/ecommerce.png",
//     github: "https://github.com/mercy-mwai/e-commerce",
//     demo: "https://e-commerce-1b015.web.app/",
//   },
//   {
//     title: "Milavi Events",
//     description:
//       "An event discovery and booking web platform built with Next.js, Supabase, and Resend with custom domain deployment.",
//     problem:
//       "Event organizers and attendees need a straightforward way to browse events, submit bookings, and receive reliable confirmation updates without manual tracking.",
//     built:
//       "Built and deployed a Next.js event booking platform backed by Supabase for data storage, Resend for email notifications, and custom DNS hosting.",
//     stack: ["Next.js", "Supabase", "Resend", "Vercel"],
//     highlight:
//       "Configured Supabase persistence, Resend booking notifications, and custom domain DNS routing for a live production launch.",
//     tags: ["Next.js", "Supabase", "Resend", "Events"],
//     screenshot: "/assets/images/milavi.png",
//     github: "https://github.com/mercy-mwai/milavi-events",
//     demo: "https://milavit.com",
//   },
//   {
//     title: "Digital Sanctuary",
//     status: "In Progress",
//     description:
//       "A personal journaling, study planning, and reflection archive workspace currently in active development.",
//     problem:
//       "Needed a dedicated space to organize daily reflections, plan study sessions, and track personal growth instead of scattering notes across tools.",
//     built:
//       "Built the dashboard interface with daily, weekly, and monthly entry counters along with navigation for My Journal, Study Planner, and Archive.",
//     stack: ["Next.js", "Tailwind CSS", "TypeScript"],
//     highlight:
//       "Resolved date-based entry query parameters and type mismatches across the dashboard data-fetching layer.",
//     tags: ["Next.js", "Tailwind CSS", "Laravel", "In Progress"],
//     screenshot: "/assets/images/digital sanctuary.jpeg",
//     github: "https://github.com/mercy-mwai/diary-of-njoki",
//     demo: null,
//   },
// ];

// function Projects() {
//   return (
//     <Banner className="py-20">
//       <motion.h1
//         className="font-bold text-4xl pt-20 text-gray-300 text-center hover:text-amber-400"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, ease: "easeInOut" }}
//       >
//         A SMALL SECTION OF {""}
//         <span className="text-purple-400 text-4xl">MY RECENT PROJECTS</span>
//       </motion.h1>

//       <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4 mt-10">
//         {projects.map((project, index) => (
//           <div key={index} className="bg-gray-800 p-4 rounded-lg shadow-lg">
//             <img
//               src={project.screenshot}
//               alt={`${project.title} screenshot`}
//               className="w-full h-60 object-cover rounded-lg mb-4"
//             />

//             <div className="flex items-center justify-between gap-2">
//               <h2 className="text-xl font-semibold text-gray-200">
//                 {project.title}
//               </h2>
//               {project.status && (
//                 <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">
//                   {project.status}
//                 </span>
//               )}
//             </div>

//             <p className="text-gray-300 mt-1">{project.description}</p>

//             <p className="text-sm text-gray-400 mt-3">
//               <span className="font-semibold text-gray-200">Problem:</span>{" "}
//               {project.problem}
//             </p>
//             <p className="text-sm text-gray-400 mt-1">
//               <span className="font-semibold text-gray-200">What I built:</span>{" "}
//               {project.built}
//             </p>
//             <p className="text-sm text-gray-400 mt-1">
//               <span className="font-semibold text-gray-200">Highlight:</span>{" "}
//               {project.highlight}
//             </p>

//             <div className="flex flex-wrap gap-2 mt-3">
//               {project.tags.map((tag) => (
//                 <span
//                   key={tag}
//                   className="text-xs px-2.5 py-1 rounded-full bg-gray-700 text-purple-300"
//                 >
//                   {tag}
//                 </span>
//               ))}
//             </div>

//             <div className="flex justify-between items-center mt-4">
//               {project.github && (
//                 <a
//                   href={project.github}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-purple-400 hover:underline"
//                 >
//                   GitHub
//                 </a>
//               )}
//               {project.demo ? (
//                 <a
//                   href={project.demo}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-purple-400 hover:underline"
//                 >
//                   Live Demo
//                 </a>
//               ) : (
//                 <span className="text-xs text-gray-500">Demo coming soon</span>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </Banner>
//   );
// }

// export default Projects;

"use client";

import { motion } from "motion/react";
// import { projects } from "../../lib/projects";
import {projects} from "../../app/lib/projects";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24 md:px-20">
      <motion.h2
        className="font-bold text-4xl text-gray-300 text-center hover:text-amber-400"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        A SMALL SECTION OF{" "}
        <span className="text-purple-400">MY RECENT PROJECTS</span>
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-10 max-w-7xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-800 p-4 rounded-lg shadow-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              className="w-full h-60 object-cover rounded-lg mb-4"
            />

            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-semibold text-gray-200">
                {project.title}
              </h3>
              {project.status && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">
                  {project.status}
                </span>
              )}
            </div>

            <p className="text-gray-300 mt-1">{project.description}</p>

            <p className="text-sm text-gray-400 mt-3">
              <span className="font-semibold text-gray-200">Problem:</span>{" "}
              {project.problem}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              <span className="font-semibold text-gray-200">What I built:</span>{" "}
              {project.built}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              <span className="font-semibold text-gray-200">Highlight:</span>{" "}
              {project.highlight}
            </p>

            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full bg-gray-700 text-purple-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center mt-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:underline"
                >
                  GitHub
                </a>
              )}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:underline"
                >
                  Live Demo
                </a>
              ) : (
                <span className="text-xs text-gray-500">Demo coming soon</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}