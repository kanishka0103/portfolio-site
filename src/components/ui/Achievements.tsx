import { Trophy, Star, Code, Target, Medal } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'Top 10 in ZS Campus Beats Case and Tech Challenge 2025',
      description: 'Achieved top 10 position in a prestigious national-level case study and technology challenge competition, demonstrating exceptional analytical and problem-solving capabilities.',
      date: '2025',
      category: 'Competition',
      icon: Trophy,
      color: '#FFD700'
    },
    {
      title: 'Selected at College Level - Smart India Hackathon 2024',
      description: 'Successfully selected to represent the college in the Smart India Hackathon 2024, one of India\'s biggest hackathon competitions promoting innovation.',
      date: '2024',
      category: 'Hackathon',
      icon: Code,
      color: '#0073e6'
    },
    {
      title: 'Shortlisted for Coding Round - Flipkart GRiD 7.0',
      description: 'Shortlisted for the coding round of Flipkart GRiD 7.0 (2025), demonstrating strong programming skills and problem-solving abilities.',
      date: '2025',
      category: 'Competition',
      icon: Target,
      color: '#FF6B35'
    },
    {
      title: 'Solved 300+ DSA Problems on LeetCode',
      description: 'Consistently solved over 300 Data Structures and Algorithms problems on LeetCode, showcasing dedication to continuous learning and problem-solving excellence.',
      date: 'Ongoing',
      category: 'Coding',
      icon: Star,
      color: '#4CAF50'
    }
  ];

  const stats = [
    { number: '300+', label: 'DSA Problems Solved' },
    { number: '3', label: 'Major Achievements' },
    { number: '2', label: 'National Competitions' },
    { number: '1', label: 'Hackathon Selection' }
  ];

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl text-center mb-16"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878'
          }}
        >
          Achievements
        </h2>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-gray-50 rounded-lg p-6">
              <div 
                className="text-3xl md:text-4xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#0073e6'
                }}
              >
                {stat.number}
              </div>
              <div 
                className="text-base"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4"
              style={{ borderColor: achievement.color }}
            >
              <div className="flex items-start mb-4">
                <div 
                  className="p-3 rounded-full mr-4 flex-shrink-0"
                  style={{ backgroundColor: `${achievement.color}20` }}
                >
                  <achievement.icon 
                    className="h-6 w-6" 
                    style={{ color: achievement.color }} 
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span 
                      className="text-xs px-3 py-1 rounded-full uppercase tracking-wide"
                      style={{ 
                        backgroundColor: `${achievement.color}20`,
                        color: achievement.color,
                        fontFamily: 'Arial, sans-serif'
                      }}
                    >
                      {achievement.category}
                    </span>
                    <span 
                      className="text-sm"
                      style={{ 
                        fontFamily: 'Arial, sans-serif',
                        color: '#666'
                      }}
                    >
                      {achievement.date}
                    </span>
                  </div>
                </div>
              </div>

              <h3 
                className="text-xl mb-3"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                {achievement.title}
              </h3>

              <p 
                className="text-sm leading-relaxed"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333',
                  lineHeight: '1.6'
                }}
              >
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        {/* Recognition Section */}
        <div className="mt-20">
          <h3 
            className="text-3xl text-center mb-12"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#797878'
            }}
          >
            Recognition & Highlights
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-6 text-center">
              <Medal className="h-12 w-12 mx-auto mb-4" style={{ color: '#FFD700' }} />
              <h4 
                className="text-xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                Competition Excellence
              </h4>
              <p 
                className="text-sm"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                Top performer in national-level competitions and hackathons
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 text-center">
              <Code className="h-12 w-12 mx-auto mb-4" style={{ color: '#0073e6' }} />
              <h4 
                className="text-xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                Coding Proficiency
              </h4>
              <p 
                className="text-sm"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                Consistent problem-solving track record with 300+ DSA solutions
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 text-center">
              <Star className="h-12 w-12 mx-auto mb-4" style={{ color: '#4CAF50' }} />
              <h4 
                className="text-xl mb-2"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                Academic Performance
              </h4>
              <p 
                className="text-sm"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#333'
                }}
              >
                Strong academic foundation with consistent high performance
              </p>
            </div>
          </div>
        </div>

        {/* Future Goals */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h4 
            className="text-2xl text-center mb-6"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#797878'
            }}
          >
            Continuing the Journey
          </h4>
          <p 
            className="text-lg text-center leading-relaxed max-w-3xl mx-auto"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#333',
              lineHeight: '1.8'
            }}
          >
            These achievements represent my commitment to continuous learning and excellence in technology. 
            I'm always looking for new challenges to solve complex problems and contribute to innovative solutions 
            that make a real impact in the tech industry.
          </p>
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
            Interested in collaborating or learning more about my experience?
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
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}