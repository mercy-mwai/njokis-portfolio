// import Image from 'next/image'


// const skills = [
//   {
//     category: "Backend & APIs",
//     items: [
//       { src: "/assets/icons/php.svg", alt: "PHP" },
//       { src: "/assets/icons/laravel.svg", alt: "Laravel" },
//       { src: "/assets/icons/node-js.svg", alt: "Node.js" },
//       { src: "/assets/icons/restapi.svg", alt: "REST APIs" },
//     ],
//   },
//   {
//     category: "Databases & Caching",
//     items: [
//       { src: "/assets/icons/postgresql.svg", alt: "PostgreSQL" },
//       { src: "/assets/icons/mysql.svg", alt: "MySQL" },
//       { src: "/assets/icons/mongodb.svg", alt: "MongoDB" },
//     ],
//   },
//   {
//     category: "Languages",
//     items: [
//       { src: "/assets/icons/javascript.svg", alt: "JavaScript" },
//       { src: "/assets/icons/typescript.svg", alt: "TypeScript" },
//       { src: "/assets/icons/python.svg", alt: "Python" },
//       { src: "/assets/icons/java.jpg", alt: "Java" },
//     ],
//   },
//   {
//     category: "Cloud, DevOps & Workflow",
//     items: [
//       { src: "/assets/icons/git.svg", alt: "Git" },
//       { src: "/assets/icons/github.svg", alt: "GitHub" },
//       { src: "/assets/icons/docker.svg", alt: "Docker" },
//       { src: "/assets/icons/linux.webp", alt: "Linux" },
//     ],
//   },
// ];
// const SkillSection = () => {
//   return (
//     <Banner className="bg-black/10 text-white px-6 py-20  md:px-20 ">
//       <div>
//         <h1 className="text-center text-white pt-20 text-3xl font-bold">
//           PROFESSIONAL SKILLSET
//         </h1>
        
//         <div className="text-center mt-10">
//           {skills.map((section, index) => (
//             <div key={index} className="mb-9">
//               <h2 className="text-3xl font-semibold text-purple-400 mb-6">
//                 {section.category}
//               </h2>
//               <div className="flex justify-center flex-wrap gap-8">
//                 {section.items.map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="transform hover:scale-110 transition-transform duration-300"
//                   >
//                     <Image
//                       src={item.src}
//                       alt={item.alt}
//                       width={60}
//                       height={60}
//                       className="rounded-md"
//                     />
//                     <p className="text-sm mt-2 text-white">{item.alt}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//         <Projects />
//     </Banner>
//   );
// };

// export default SkillSection;

import Image from "next/image";

const skills = [
  {
    category: "Backend & APIs",
    items: [
      { src: "/assets/icons/php.svg", alt: "PHP" },
      { src: "/assets/icons/laravel.svg", alt: "Laravel" },
      { src: "/assets/icons/node-js.svg", alt: "Node.js" },
      { src: "/assets/icons/restapi.svg", alt: "REST APIs" },
    ],
  },
  {
    category: "Databases & Caching",
    items: [
      { src: "/assets/icons/postgresql.svg", alt: "PostgreSQL" },
      { src: "/assets/icons/mysql.svg", alt: "MySQL" },
      { src: "/assets/icons/mongodb.svg", alt: "MongoDB" },
    ],
  },
  {
    category: "Languages",
    items: [
      { src: "/assets/icons/javascript.svg", alt: "JavaScript" },
      { src: "/assets/icons/typescript.svg", alt: "TypeScript" },
      { src: "/assets/icons/python.svg", alt: "Python" },
      { src: "/assets/icons/java.jpg", alt: "Java" },
    ],
  },
  {
    category: "Cloud, DevOps & Workflow",
    items: [
      { src: "/assets/icons/git.svg", alt: "Git" },
      { src: "/assets/icons/github.svg", alt: "GitHub" },
      { src: "/assets/icons/docker.svg", alt: "Docker" },
      { src: "/assets/icons/linux.webp", alt: "Linux" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-black/10 text-white px-6 py-24 md:px-20"
    >
      <h2 className="text-center text-white text-3xl font-bold">
        PROFESSIONAL SKILLSET
      </h2>

      <div className="text-center mt-10">
        {skills.map((section) => (
          <div key={section.category} className="mb-9">
            <h3 className="text-3xl font-semibold text-purple-400 mb-6">
              {section.category}
            </h3>
            <div className="flex justify-center flex-wrap gap-8">
              {section.items.map((item) => (
                <div
                  key={item.alt}
                  className="flex flex-col items-center transform hover:scale-110 transition-transform duration-300"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={60}
                    height={60}
                    className="rounded-md"
                  />
                  <p className="text-sm mt-2 text-white">{item.alt}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}