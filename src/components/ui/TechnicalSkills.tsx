import { Code, Database, Palette, Zap, Settings, BookOpen } from 'lucide-react';

export default function TechnicalSkills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      color: '#4CAF50',
      skills: ['C++', 'Java', 'Python', 'JavaScript']
    },
    {
      title: 'Development Technologies',
      icon: Settings,
      color: '#2196F3',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Express.js', 'Node.js', 'MongoDB']
    },
    {
      title: 'Frameworks & Libraries',
      icon: Zap,
      color: '#FF9800',
      skills: ['Tailwind CSS', 'React', 'Redux', 'JWT', 'Bcrypt']
    },
    {
      title: 'Animation & UI Libraries',
      icon: Palette,
      color: '#9C27B0',
      skills: ['GSAP', 'ScrollTrigger', 'Locomotive.js']
    },
    {
      title: 'Databases',
      icon: Database,
      color: '#607D8B',
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Development Tools',
      icon: Settings,
      color: '#795548',
      skills: ['Git', 'GitHub', 'VS Code', 'Figma']
    }
  ];

  const courseworkSkills = [
    'Database Management Systems (DBMS)',
    'Computer Networks (CN)',
    'Operating Systems (OS)',
    'Data Structures & Algorithms (DSA)'
  ];

  const softSkills = [
    'Problem Solving',
    'Communication',
    'Teamwork',
    'Leadership',
    'Time Management',
    'Critical Thinking'
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl text-center mb-16"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878'
          }}
        >
          Technical Skills
        </h2>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center mb-6">
                <div 
                  className="p-3 rounded-full mr-4"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <category.icon 
                    className="h-6 w-6" 
                    style={{ color: category.color }} 
                  />
                </div>
                <h3 
                  className="text-xl"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#797878'
                  }}
                >
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="flex items-center justify-between py-2 px-3 rounded-lg transition-colors hover:bg-gray-50"
                  >
                    <span 
                      className="text-base"
                      style={{ 
                        fontFamily: 'Arial, sans-serif',
                        color: '#333'
                      }}
                    >
                      {skill}
                    </span>
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: category.color }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Coursework & Academic Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div 
                className="p-3 rounded-full mr-4"
                style={{ backgroundColor: '#0073e620' }}
              >
                <BookOpen className="h-6 w-6" style={{ color: '#0073e6' }} />
              </div>
              <h3 
                className="text-2xl"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                Coursework
              </h3>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              {courseworkSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="p-3 rounded-lg border-l-4 transition-colors hover:bg-blue-50"
                  style={{ borderColor: '#0073e6' }}
                >
                  <span 
                    className="text-base"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#333'
                    }}
                  >
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div 
                className="p-3 rounded-full mr-4"
                style={{ backgroundColor: '#4CAF5020' }}
              >
                <Zap className="h-6 w-6" style={{ color: '#4CAF50' }} />
              </div>
              <h3 
                className="text-2xl"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                Soft Skills
              </h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {softSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="text-center py-3 px-4 rounded-lg transition-colors hover:scale-105"
                  style={{ 
                    backgroundColor: '#4CAF5010',
                    border: '1px solid #4CAF5030'
                  }}
                >
                  <span 
                    className="text-sm"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#333'
                    }}
                  >
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
          <h3 
            className="text-3xl text-center mb-8"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#797878'
            }}
          >
            Skills Overview
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div 
                className="text-3xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#0073e6'
                }}
              >
                300+
              </div>
              <p 
                className="text-base"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                DSA Problems Solved
              </p>
            </div>
            
            <div>
              <div 
                className="text-3xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#0073e6'
                }}
              >
                MERN
              </div>
              <p 
                className="text-base"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                Full Stack Expertise
              </p>
            </div>
            
            <div>
              <div 
                className="text-3xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#0073e6'
                }}
              >
                2+
              </div>
              <p 
                className="text-base"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                Years Experience
              </p>
            </div>
            
            <div>
              <div 
                className="text-3xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#0073e6'
                }}
              >
                5+
              </div>
              <p 
                className="text-base"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                Major Projects
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p 
            className="text-lg mb-6"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#333'
            }}
          >
            Ready to put these skills to work on your next project?
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-8 py-3 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200"
            style={{ 
              backgroundColor: '#0073e6',
              color: 'white',
              fontFamily: 'Arial, sans-serif',
              borderRadius: '30px',
              border: 'none'
            }}
          >
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  );
}