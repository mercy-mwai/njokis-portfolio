// "use client"

// import { Typewriter } from "react-simple-typewriter";

// import { useRouter } from "next/navigation";
// import { motion, useAnimation } from "motion/react"
// import { useEffect, useRef } from "react";

// const Home = () => {
//   const controls = useAnimation();
//   const sequence = useRef([
//     [ "rotate", 15, { duration: 0.2, ease: "easeInOut" } ],
//     [ "rotate", -15, { duration: 0.2, ease: "easeInOut" } ],
//     [ "rotate", 10, { duration: 0.2, ease: "easeInOut" } ],
//     [ "rotate", -10, { duration: 0.2, ease: "easeInOut" } ],
//     [ "rotate", 5, { duration: 0.2, ease: "easeInOut" } ],
//     [ "rotate", -5, { duration: 0.2, ease: "easeInOut" } ],
//     [ "rotate", 0, { duration: 0.2, ease: "easeInOut" } ],
//   ]).current;

//   useEffect(() => {
//     const doAnimation = async () => {
//       for (const [key, value, options] of sequence) {
//         await controls.start({ [key]: value, ...options });
//       }
//     };

//     doAnimation();
//   }, [controls, sequence]);


//   const router = useRouter();
//   const handleClick = () => {
//     router.push("/contact");
//   };
//   return (
//     <Banner>
     
//       <Nav />
//       {/* Content */}
//       <div 
//       id="hero"
//       className="relative z-20 text-white pt-20 sm:pt-24 md:pt-32 lg:pt-60 px-6 sm:px-10 md:px-20">
//         <h1 
//         className="text-[2.4em] font-bold mb-6 text-left pl-14"
//         >
//           Hi there{" "}
//           <motion.span 
//           role="img" 
//           className="inline-block"
//           aria-label="waving hand"  
//           animate={controls}
          
//           >
//             👋🏽
//           </motion.span>
//         </h1>
//         <motion.h1 
//         className="text-[2.5em] pl-14"
//         initial={{y: -20, opacity:0}}
//         whileInView={{y:0, opacity:1}}
//         transition={{duration:0.6}}
//         >
//           I'M <strong className="text-purple-300">NJOKI MWAI</strong>
//         </motion.h1>
//         <p className="mt-4 text-[2.0em] text-left pl-14 text-purple-300">
//           <Typewriter
//             words={[
//               "Software Developer 👩🏽‍💻",
//               "Lifelong Learner 🚀",
//               "Welcome to my portfolio ✨",
//               "Let's build something amazing 🚀",
//             ]}
//             loop={0}
//             cursor
//             cursorStyle="_"
//             typeSpeed={70}
//             deleteSpeed={50}
//             delaySpeed={1000}
//           />
//         </p>
//         <div className=" mx-auto flex flex-col md:flex-row  items-start gap-10 ml-10 mt-7">
//           <button
//             onClick={handleClick}
//             className="
//       relative overflow-hidden group
//        text-white font-medium
//         px-3 py-3 mt-4
//          rounded-full
//         bg-gradient-to-r from-purple-500 to-indigo-600
//         shadow-lg
//         transition-transform duration-300
//         hover:scale-105
//   "
//           >
//             <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full" />
//             <span className="relative z-10">Contact Me</span>
//           </button>

//           <button
//             onClick={() => router.push("/projects")}
//             className="
//       relative overflow-hidden group
//        text-white font-medium
//         px-3 py-3 mt-4
//          rounded-full
//         bg-gradient-to-r from-purple-500 to-indigo-600
//         shadow-lg
//         transition-transform duration-300
//         hover:scale-105
//   "
//           >
//             <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full" />
//             <span className="relative z-10">View My Work</span>
//           </button>

//           <a
//             href="/Njoki.pdf"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="bg-purple-500 text-white px-3 py-3 mt-4 rounded-md hover:bg-purple-600 transition duration-300"
//           >
//             View Resume
//           </a>
//         </div>
//       </div>
//       <AboutSection />
//     </Banner>
//   );
// };

// export default Home;
"use client";

import { Typewriter } from "react-simple-typewriter";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";

const buttonClass =
  "relative overflow-hidden group text-white font-medium px-3 py-3 mt-4 rounded-full " +
  "bg-gradient-to-r from-purple-500 to-indigo-600 shadow-lg " +
  "transition-transform duration-300 hover:scale-105";

export default function Hero() {
  const router = useRouter();

  return (
    <section
      id="home"
      className="relative z-20 min-h-screen scroll-mt-24 text-white pt-20 sm:pt-24 md:pt-32 lg:pt-60 px-6 sm:px-10 md:px-20"
    >
      <h1 className="text-[2.4em] font-bold mb-6 text-left pl-14">
        Hi there{" "}
        <motion.span
          role="img"
          aria-label="waving hand"
          className="inline-block"
          animate={{ rotate: [0, 15, -15, 10, -10, 5, -5, 0] }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          👋🏽
        </motion.span>
      </h1>

      <motion.h1
        className="text-[2.5em] pl-14"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        I&apos;M <strong className="text-purple-300">NJOKI MWAI</strong>
      </motion.h1>

      <p className="mt-4 text-[2.0em] text-left pl-14 text-purple-300">
        <Typewriter
          words={[
            "Software Developer 👩🏽‍💻",
            "Lifelong Learner 🚀",
            "Welcome to my portfolio ✨",
            "Let's build something amazing 🚀",
          ]}
          loop={0}
          cursor
          cursorStyle="_"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </p>

      <div className="flex flex-col md:flex-row items-start gap-10 ml-10 mt-7">
        <button onClick={() => router.push("/contact")} className={buttonClass}>
          <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full" />
          <span className="relative z-10">Contact Me</span>
        </button>

        {/* In-page scroll instead of a route change */}
        <a href="#projects" className={`${buttonClass} inline-block`}>
          <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full" />
          <span className="relative z-10">View My Work</span>
        </a>

        <a
          href="/Njoki.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-purple-500 text-white px-3 py-3 mt-4 rounded-md hover:bg-purple-600 transition duration-300"
        >
          View Resume
        </a>
      </div>
    </section>
  );
}