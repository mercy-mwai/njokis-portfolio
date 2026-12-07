// "use client";
// import Image from "next/image";
// import Tilt from "react-parallax-tilt";
// import { motion } from "motion/react";


// const AboutSection = () => {
  
//   return (
//     <Banner
//       className="bg-black/10 text-white px-6 py-16 md:px-20
// "
//       id="about"
//     >
     
//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
//         <div className="w-full md:w-2/3 mt-20 md:mt-40 text-center md:text-left px-2 sm:px-6">
//           <motion.h1
//             className="text-3xl sm:text-4xl font-bold mb-4 text-white"
//             initial={{ y: -20, opacity: 0 }}
//             whileInView={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//           >
//             LET ME <span className="text-purple-400">INTRODUCE</span> MYSELF
//           </motion.h1>
//           <p className="text-base sm:text-lg leading-relaxed mb-4 text-white">
//             Hey there! I&apos;m Njoki Mwai, a backend{" "}
//             <strong>Software Developer</strong> driven by curiosity and a
//             hands-on approach to engineering. My journey into tech started with
//             building real projects from the ground up debugging migrations,
//             structuring RESTful APIs, and mastering core fundamentals rather
//             than taking shortcuts.
//             <br />
//             <br />I build responsive interfaces with{" "}
//             <strong>React, Next.js, and TypeScript</strong> paired with reliable
//             backends using{" "}
//             <span className="text-purple-400 font-semibold">
//               PHP, Laravel, Node.js, PostgreSQL, and MySQL.
//             </span>
//             <br />
//             <br />
//             I&apos;m comfortable working with <strong>
//               Git &amp; GitHub
//             </strong>{" "}
//             in team workflows, alongside tools like{" "}
//             <strong>Vercel, Docker, and Linux</strong> for deployment and
//             infrastructure. I&apos;m also expanding my skills in{" "}
//             <span className="text-purple-400 font-semibold">
//               Java
//             </span>{" "}
//             for object-oriented systems.
//             <br />
//             <br />I care about turning real-world ideas into clean, maintainable
//             applications and collaborating with teams where I can keep shipping
//             and growing.
//           </p>
//         </div>

//         {/* Image Banner */}
//         <div className="md:w-1/3 flex justify-center md:justify-end md:mt-50">
//           <Tilt>
//             <motion.div
//               initial={{ scale: 0 }}
//               whileInView={{ scale: 1 }}
//               transition={{ duration: 0.5 }}
//             >
//               <Image
//                 src="/assets/images/Njoki.jpeg"
//                 width={250}
//                 height={250}
//                 alt="Njoki"
//                 className="rounded-full border-4 border-purple-500 shadow-lg"
//               />
//             </motion.div>
//           </Tilt>
//         </div>
//       </div>
//       <SkillSection />
//     </Banner>
//   );
// };

// export default AboutSection;
"use client";

import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { motion } from "motion/react";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-black/10 text-white px-6 py-24 md:px-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        <div className="w-full md:w-2/3 text-center md:text-left px-2 sm:px-6">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-4 text-white"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            LET ME <span className="text-purple-400">INTRODUCE</span> MYSELF
          </motion.h2>

          <p className="text-base sm:text-lg leading-relaxed mb-4 text-white">
            Hey there! I&apos;m Njoki Mwai, a backend{" "}
            <strong>Software Developer</strong> driven by curiosity and a
            hands-on approach to engineering. My journey into tech started with
            building real projects from the ground up debugging migrations,
            structuring RESTful APIs, and mastering core fundamentals rather
            than taking shortcuts.
            <br />
            <br />I build responsive interfaces with{" "}
            <strong>React, Next.js, and TypeScript</strong> paired with reliable
            backends using{" "}
            <span className="text-purple-400 font-semibold">
              PHP, Laravel, Node.js, PostgreSQL, and MySQL.
            </span>
            <br />
            <br />
            I&apos;m comfortable working with <strong>Git &amp; GitHub</strong>{" "}
            in team workflows, alongside tools like{" "}
            <strong>Vercel, Docker, and Linux</strong> for deployment and
            infrastructure. I&apos;m also expanding my skills in{" "}
            <span className="text-purple-400 font-semibold">Java</span> for
            object-oriented systems.
            <br />
            <br />I care about turning real-world ideas into clean,
            maintainable applications and collaborating with teams where I can
            keep shipping and growing.
          </p>
        </div>

        <div className="md:w-1/3 flex justify-center md:justify-end">
          <Tilt>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src="/assets/images/Njoki.jpeg"
                width={250}
                height={250}
                alt="Njoki"
                className="rounded-full border-4 border-purple-500 shadow-lg"
              />
            </motion.div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}