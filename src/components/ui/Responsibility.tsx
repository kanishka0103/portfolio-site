import { Users, Heart,  Handshake } from 'lucide-react';

export default function Responsibility() {
  const positions = [
    {
      title: 'Volunteer - ISC IET Sports Competition',
      organization: 'Institute of Engineering & Technology',
      description: 'Volunteered in organizing and managing the ISC IET Sports Competition, assisting in event coordination, participant management, and ensuring smooth execution of various sporting events.',
      duration: '2023',
      responsibilities: [
        'Assisted in event planning and coordination',
        'Managed participant registration and logistics',
        'Supported event execution and crowd management',
        'Collaborated with organizing committee members'
      ],
      icon: Users,
      color: '#4CAF50'
    },
    {
      title: 'Team Member - ArtLegion',
      organization: 'Subharambh 2023 Orientation',
      description: 'Participated as part of the ArtLegion team during Subharambh 2023 Orientation program, contributing to mentoring new students and helping them transition into college life.',
      duration: '2023',
      responsibilities: [
        'Mentored incoming freshman students',
        'Organized orientation activities and workshops',
        'Provided guidance on academic and campus life',
        'Facilitated team-building exercises'
      ],
      icon: Heart,
      color: '#FF9800'
    }
  ];

  const skills = [
    {
      skill: 'Leadership',
      description: 'Led teams and guided junior students through mentorship programs'
    },
    {
      skill: 'Event Management',
      description: 'Coordinated sports competitions and orientation programs'
    },
    {
      skill: 'Communication',
      description: 'Effectively communicated with diverse groups of students and staff'
    },
    {
      skill: 'Teamwork',
      description: 'Collaborated with various committees and team members'
    },
    {
      skill: 'Problem Solving',
      description: 'Resolved logistical challenges during event management'
    },
    {
      skill: 'Mentoring',
      description: 'Guided new students in their academic and personal development'
    }
  ];

  return (
    <section id="responsibility" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl text-center mb-16"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878'
          }}
        >
          Leadership & Responsibility
        </h2>

        {/* Positions of Responsibility */}
        <div className="space-y-8 mb-16">
          {positions.map((position, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start mb-6">
                <div 
                  className="p-4 rounded-full mr-6 flex-shrink-0"
                  style={{ backgroundColor: `${position.color}20` }}
                >
                  <position.icon 
                    className="h-8 w-8" 
                    style={{ color: position.color }} 
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 
                        className="text-2xl mb-2"
                        style={{ 
                          fontFamily: 'Arial, sans-serif',
                          color: '#797878'
                        }}
                      >
                        {position.title}
                      </h3>
                      <p 
                        className="text-lg"
                        style={{ 
                          fontFamily: 'Arial, sans-serif',
                          color: '#0073e6'
                        }}
                      >
                        {position.organization}
                      </p>
                    </div>
                    <span 
                      className="text-sm px-4 py-2 rounded-full mt-2 md:mt-0"
                      style={{ 
                        backgroundColor: `${position.color}20`,
                        color: position.color,
                        fontFamily: 'Arial, sans-serif'
                      }}
                    >
                      {position.duration}
                    </span>
                  </div>
                  
                  <p 
                    className="text-base leading-relaxed mb-6"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#333',
                      lineHeight: '1.7'
                    }}
                  >
                    {position.description}
                  </p>

                  <div>
                    <h4 
                      className="text-lg mb-4"
                      style={{ 
                        fontFamily: 'Arial, sans-serif',
                        color: '#797878'
                      }}
                    >
                      Key Responsibilities
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {position.responsibilities.map((responsibility, respIndex) => (
                        <div key={respIndex} className="flex items-start">
                          <div 
                            className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"
                            style={{ backgroundColor: position.color }}
                          ></div>
                          <span 
                            className="text-sm"
                            style={{ 
                              fontFamily: 'Arial, sans-serif',
                              color: '#333'
                            }}
                          >
                            {responsibility}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Developed */}
        <div className="mb-16">
          <h3 
            className="text-3xl text-center mb-12"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#797878'
            }}
          >
            Skills Developed Through Leadership
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: '#0073e6' }}
                  ></div>
                  <h4 
                    className="text-lg"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#797878'
                    }}
                  >
                    {skill.skill}
                  </h4>
                </div>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333',
                    lineHeight: '1.6'
                  }}
                >
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
          <div className="text-center mb-8">
            <Handshake className="h-16 w-16 mx-auto mb-4" style={{ color: '#0073e6' }} />
            <h3 
              className="text-3xl mb-4"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#797878'
              }}
            >
              Community Impact
            </h3>
          </div>
          
          
          <div className="mt-8 text-center">
            <p 
              className="text-lg leading-relaxed max-w-3xl mx-auto"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#333',
                lineHeight: '1.8'
              }}
            >
              Through these leadership roles, I've developed strong interpersonal skills, learned to work 
              effectively in diverse teams, and gained valuable experience in project management and mentorship. 
              These experiences have shaped my ability to collaborate, lead, and contribute positively to any team or organization.
            </p>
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
            Looking for a team player with leadership experience?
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
            Let's Collaborate
          </button>
        </div>
      </div>
    </section>
  );
}