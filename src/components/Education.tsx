import React from 'react';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  const education = [
    {
      degree: 'Higher National Diploma in Computing (Pearson BTEC Level 5)',
      institution: 'British College of Applied Studies (BCAS)',
      period: '2023 – 2025',
      gpa: 'Overall Distinction',
      description: 'Specialization in Software Engineering under Pearson BTEC framework',
      achievements: ['Top Performer – Overall Distinction']
    },
    {
      degree: 'NVQ Level 4 - ICT Technician',
      institution: 'National Apprentice and Industrial Training Authority (NAITA)',
      period: '2022',
      gpa: '',
      description: 'Professional vocational training in Information & Communication Technology',
      achievements: []
    },
    {
      degree: 'G.C.E Advanced Level – Bio Science Stream',
      institution: 'J/Nelliady Central College',
      period: '2020',
      gpa: '3C Passes',
      description: 'Focused on Biology, Chemistry, and Physics with strong academic foundation',
      achievements: []
    },
    {
      degree: 'G.C.E Ordinary Level',
      institution: 'J/Nelliady Central College',
      period: '2017',
      gpa: '9A Passes',
      description: 'Completed with distinctions including ICT and English',
      achievements: []
    }
  ];

  const certifications = [
    'CompTIA: IT Fundamentals+ (FC0-U61)',
    'Microsoft Azure Fundamentals (Trainocate)',
    'Microsoft 365: Office Fundamentals',
    'NVQ Level 4: ICT Technician'
  ];

  return (
    <section id="education" className="py-20 text-xl bg-gray-100 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-950 dark:text-white mb-6">
              Education & Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
              My academic qualifications and industry certifications that reflect my dedication and skill development.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                <GraduationCap className="text-blue-600" size={28} />
                Academic Education
              </h3>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                          {edu.degree}
                        </h4>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                          {edu.institution}
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-lg mb-3">
                          {edu.description}
                        </p>
                      </div>

                      <div className="text-right text-base text-gray-500 dark:text-gray-400 ml-4">
                        <div className="flex items-center gap-1 mb-1">
                          <Calendar size={14} />
                          {edu.period}
                        </div>
                        {edu.gpa && (
                          <div className="font-semibold text-emerald-600 dark:text-emerald-400">
                            {edu.gpa}
                          </div>
                        )}
                      </div>
                    </div>

                    {edu.achievements.length > 0 && (
                      <div>
                        <h5 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Achievements:</h5>
                        <div className="flex flex-wrap gap-2">
                          {edu.achievements.map((achievement, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full text-base font-medium"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                <Award className="text-purple-600" size={28} />
                Professional Certifications
              </h3>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-xl border border-gray-100 dark:border-gray-700">
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-200 font-medium">{cert}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3">Continuous Learning</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed text-justify">
                    I’m passionate about ongoing learning and actively enhance my skills through online platforms, certifications,
                    and tech workshops. Currently exploring advanced topics in modern technologies and frameworks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
