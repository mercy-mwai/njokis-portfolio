// "use client";

// import { useState } from "react";
// import Link from "next/link";

// const links = [
//   { href: "/#home", label: "Home" },
//   { href: "/#about", label: "About" },
//   { href: "/#skills", label: "Skills" },
//   { href: "/#projects", label: "Projects" },
//   { href: "/#contact", label: "Contact" },
// ];

// const NavLink = ({ href, label, onClick }) => (
//   <Link
//     href={href}
//     onClick={onClick}
//     className="text-white hover:bg-purple-900 hover:text-white rounded-lg px-3 py-2 text-lg transition duration-300"
//   >
//     {label}
//   </Link>
// );

// const Nav = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen((open) => !open);
//   const closeMenu = () => setIsOpen(false);

//   return (
//     <nav className="fixed top-0 left-0 w-full p-0 z-50 bg-white/1 backdrop-blur-md border-b border-white/20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
//         {/* Logo */}
//         <Link href="/#home" className="text-white text-2xl font-bold">
//           NM.
//         </Link>

//         {/* Desktop menu */}
//         <div className="hidden md:flex space-x-6">
//           {links.map((link) => (
//             <NavLink key={link.label} {...link} />
//           ))}
//         </div>

//         {/* Mobile button */}
//         <div className="md:hidden">
//           <button
//             onClick={toggleMenu}
//             aria-label={isOpen ? "Close menu" : "Open menu"}
//             aria-expanded={isOpen}
//             className="text-white focus:outline-none focus:ring-2 focus:ring-white p-2 rounded"
//           >
//             <svg
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
//               />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile menu */}
//       {isOpen && (
//         <div className="md:hidden bg-black/80 backdrop-blur-sm border-t border-white/10">
//           <div className="px-4 py-4 flex flex-col space-y-4">
//             {links.map((link) => (
//               <NavLink key={link.label} {...link} onClick={closeMenu} />
//             ))}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Nav;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { id: "home", href: "/#home", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

const NavLink = ({ href, label, isActive, onClick }) => (
  <Link
    href={href}
    onClick={onClick}
    aria-current={isActive ? "page" : undefined}
    className={`rounded-lg px-3 py-2 text-lg transition duration-300 ${
      isActive
        ? "bg-purple-600 text-white font-semibold shadow-sm"
        : "text-white hover:bg-purple-900 hover:text-white"
    }`}
  >
    {label}
  </Link>
);

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => setIsOpen((open) => !open);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full p-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/#home"
          onClick={() => setActiveId("home")}
          className="text-white text-2xl font-bold"
        >
          NM.
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex space-x-3">
          {links.map((link) => (
            <NavLink
              key={link.id}
              {...link}
              isActive={activeId === link.id}
              onClick={() => setActiveId(link.id)}
            />
          ))}
        </div>

        {/* Mobile button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="text-white focus:outline-none focus:ring-2 focus:ring-white p-2 rounded"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-sm border-t border-white/10">
          <div className="px-4 py-4 flex flex-col space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.id}
                {...link}
                isActive={activeId === link.id}
                onClick={() => {
                  setActiveId(link.id);
                  closeMenu();
                }}
              />
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;