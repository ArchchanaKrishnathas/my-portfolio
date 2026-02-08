import React from 'react';

export const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        { name: "React/Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 88 },
      ]
    },
    {
      title: "Backend Technologies",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Python", level: 70 },
        { name: "Java", level: 75 },
        { name: "REST APIs", level: 90 },
      ]
    },
    {
      title: "Databases & Tools",
      skills: [
        { name: "MongoDB", level: 82 },
        { name: "MySQL", level: 90 },
        { name: "Git/GitHub", level: 92 },
        { name: "Firebase", level: 75 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-[#0f172a] transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-950 dark:text-cyan-300 mb-6">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A comprehensive toolkit of modern technologies and frameworks I use to build robust applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-gray-50 dark:bg-white/5 p-8 rounded-xl border border-gray-100 dark:border-white/10 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-2xl font-bold mb-6 text-center text-cyan-700 dark:text-cyan-200">
                  {category.title}
                </h3>

                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-medium text-gray-700 dark:text-gray-200">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-white/20 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">
              Additional Technologies
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Figma", "AWS", "Pandas", "Matplotlib", "Azure", "Firebase", "Vite",
                "Socket.io", "Postman", "Arduino IoT"
              ].map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-gray-700 dark:text-gray-100 rounded-full text-lg font-medium hover:shadow-md transition-shadow duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
