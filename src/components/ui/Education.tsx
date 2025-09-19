import { GraduationCap, Award, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl text-center mb-16"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878'
          }}
        >
          Education
        </h2>

        <div className="space-y-8">
          {/* Bachelor's Degree */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div 
                className="p-3 rounded-full mr-4"
                style={{ backgroundColor: '#0073e6' }}
              >
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 
                  className="text-2xl mb-1"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#797878'
                  }}
                >
                  Bachelor of Engineering
                </h3>
                <p 
                  className="text-lg"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Electronics & Telecommunication Engineering
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <p 
                  className="text-lg font-medium"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Institute of Engineering & Technology, DAVV, Indore
                </p>
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#666'
                  }}
                >
                  Nov 2022 – May 2026 (Expected)
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5" style={{ color: '#0073e6' }} />
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  CGPA: 7.59/10
                </p>
              </div>
              
              <div className="mt-6">
                <p 
                  className="text-base leading-relaxed"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#666',
                    lineHeight: '1.7'
                  }}
                >
                  Pursuing comprehensive studies in electronics, telecommunications, digital signal processing, 
                  and embedded systems. Actively engaged in practical projects combining theoretical knowledge 
                  with real-world applications in software development.
                </p>
              </div>
            </div>
          </div>

          {/* Higher Secondary */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div 
                className="p-3 rounded-full mr-4"
                style={{ backgroundColor: '#0073e6' }}
              >
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-xl mb-1"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#797878'
                  }}
                >
                  Higher Secondary (Class XII)
                </h3>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <p 
                  className="text-lg font-medium"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Magadham International School, Vidisha
                </p>
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#666'
                  }}
                >
                  2021–2022
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5" style={{ color: '#0073e6' }} />
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Percentage: 86.6%
                </p>
              </div>
            </div>
          </div>

          {/* Senior Secondary */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div 
                className="p-3 rounded-full mr-4"
                style={{ backgroundColor: '#0073e6' }}
              >
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-xl mb-1"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#797878'
                  }}
                >
                  Senior Secondary (Class X)
                </h3>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <p 
                  className="text-lg font-medium"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Trinity Convent Senior Secondary School, Vidisha
                </p>
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#666'
                  }}
                >
                  2019–2020
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5" style={{ color: '#0073e6' }} />
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Percentage: 92.4%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Excellence */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
            <h3 
              className="text-3xl text-center mb-8"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#797878'
              }}
            >
              Academic Journey
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div 
                  className="text-4xl mb-2"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#0073e6'
                  }}
                >
                  7.5+
                </div>
                <p 
                  className="text-lg"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Current CGPA
                </p>
              </div>
              
              <div>
                <div 
                  className="text-4xl mb-2"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#0073e6'
                  }}
                >
                  90+
                </div>
                <p 
                  className="text-lg"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Class 10th (CBSE)
                </p>
              </div>
              
              <div>
                <div 
                  className="text-4xl mb-2"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#0073e6'
                  }}
                >
                  85+
                </div>
                <p 
                  className="text-lg"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Class 12th (CBSE)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}