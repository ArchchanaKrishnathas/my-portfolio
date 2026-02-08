import React from 'react';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Code className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "Full Stack Development",
      description: "Expertise in both frontend and backend technologies"
    },
    {
      icon: <Database className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "Database Design",
      description: "Proficient in designing efficient database architectures"
    },
    {
      icon: <Globe className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />,
      title: "Web Technologies",
      description: "Modern web development with latest frameworks"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
      title: "Mobile Development",
      description: "Cross-platform mobile application development"
    }
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-white dark:bg-gradient-to-br dark:from-[#097376] dark:via-[#024959] dark:to-[#011f2b] py-20 px-4 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-800 dark:text-white mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-4xl font-bold text-cyan-800 dark:text-white">
              Crafting Digital Solutions with Passion
            </h3>

            <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed text-justify">
              Hi, My name is Archchana Krishnathas. I am a highly motivated and passionate Full Stack Developer,
              currently pursuing my BTEC Higher National Diploma in Software Engineering with an Overall Distinction.
            </p>

            <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed text-justify">
              My strengths lie in analytical thinking, problem-solving, and applying both academic and practical
              knowledge to real-world projects. I am eager to continuously learn and contribute to dynamic,
              fast-paced technology environments.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full font-medium text-xl">
                Problem Solver
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded-full font-medium text-xl">
                Team Player
              </span>
              <span className="px-4 py-2 bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 rounded-full font-medium text-xl">
                Innovation Focused
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-white/10 p-6 rounded-xl shadow-md hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-white/20"
              >
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


// import AboutImg from '../assets/about.jpg';
// import React, { FC } from 'react';

// const About: FC = () => {
//   const config = {
//     line1:
//       'Hi, My name is Archchana Krishnathas. I am a highly motivated and passionate Full Stack Developer, currently pursuing my BTEC Higher National Diploma in Software Engineering with an Overall Distinction.',
//     line2:
//       'My strengths lie in analytical thinking, problem-solving, and applying both academic and practical knowledge to real-world projects.',
//     line3:
//       'I am eager to continuously learn and contribute to dynamic, fast-paced technology environments.',
//   };

//   return (
//     <section
//       id="about"
//       className="min-h-screen flex items-center justify-center px-6 py-12 text-xl bg-gray-100"
//     >
//       <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl w-full gap-10">
//         {/* Image Section */}
//         <div className="md:w-1/2 flex justify-center">
//           <img src={AboutImg} alt="About" className="max-w-md w-full rounded-xl shadow-xl" />
//         </div>

//         {/* Text Section */}
//         <div className="md:w-1/2 text-black">
//           <h1 className="text-4xl font-bold mb-6 text-cyan-900 border-b-4 border-cyan-500 w-fit">
//             About Me
//           </h1>
//           <p className="mb-4 text-justify">{config.line1}</p>
//           <p className="mb-4 text-justify">{config.line2}</p>
//           <p className="mb-4 text-justify">{config.line3}</p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;
