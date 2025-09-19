import { ExternalLink, Github, Search, Gavel } from 'lucide-react';
// import { ImageWithFallback } from './figma/ImageWithFallback';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Projects() {
  const projects = [
    {
      title: 'Real-Time Code Error Finder',
      description: 'Built a platform to detect and highlight errors from user-submitted code in real time, reducing debugging time by up to 70%. Integrated compiler API and live feedback for instant error detection with an interactive frontend ensuring smooth UX.',
      techStack: ['React', 'Node.js', 'Tailwind CSS', 'Compiler API', 'JavaScript'],
      image: 'https://images.unsplash.com/photo-1568716353609-12ddc5c67f04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwZGVidWdnaW5nJTIwZXJyb3IlMjBkZXRlY3Rpb258ZW58MXx8fHwxNzU4MjgzNDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      githubLink: 'https://github.com/kanishka0103/code-error-finder',
      liveLink: 'https://code-error-finder.vercel.app',
      icon: Search,
      highlights: [
        'Reduced debugging time by 70%',
        'Real-time error detection',
        'Interactive frontend design'
      ]
    },
    {
      title: 'Auction Platform',
      description: 'Developed comprehensive auction system with distinct roles (auctioneer, bidder, admin) using JWT & Bcrypt for secure authentication. Integrated Cloudinary for optimized image storage, reducing load times by 40%. Implemented dynamic leaderboard using Redux, enhancing user engagement by 30%.',
      techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Redux', 'JWT', 'Tailwind CSS', 'Cloudinary'],
      image: 'https://images.unsplash.com/photo-1642052503083-bc49dd433478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBhdWN0aW9uJTIwcGxhdGZvcm18ZW58MXx8fHwxNzU4MjgzNDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      githubLink: 'https://github.com/kanishka0103/auction-platform',
      liveLink: 'https://auction-platform-demo.vercel.app',
      icon: Gavel,
      highlights: [
        'Multi-role authentication system',
        '40% faster image loading',
        '30% increased user engagement'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl text-center mb-16"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878'
          }}
        >
          Projects
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-4">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <Github className="h-6 w-6" style={{ color: '#333' }} />
                    </a>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <ExternalLink className="h-6 w-6" style={{ color: '#333' }} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div 
                    className="p-2 rounded-full mr-3"
                    style={{ backgroundColor: '#0073e6' }}
                  >
                    <project.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 
                    className="text-2xl"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#797878'
                    }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p 
                  className="text-base mb-6 leading-relaxed"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333',
                    lineHeight: '1.7'
                  }}
                >
                  {project.description}
                </p>

                {/* Key Highlights */}
                <div className="mb-6">
                  <h4 
                    className="text-sm mb-3 uppercase tracking-wide"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#797878'
                    }}
                  >
                    Key Achievements
                  </h4>
                  <div className="space-y-2">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <div key={highlightIndex} className="flex items-center">
                        <div 
                          className="w-2 h-2 rounded-full mr-3"
                          style={{ backgroundColor: '#0073e6' }}
                        ></div>
                        <span 
                          className="text-sm"
                          style={{ 
                            fontFamily: 'Arial, sans-serif',
                            color: '#333'
                          }}
                        >
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 
                    className="text-sm mb-3 uppercase tracking-wide"
                    style={{ 
                      fontFamily: 'Arial, sans-serif',
                      color: '#797878'
                    }}
                  >
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-sm rounded-full"
                        style={{ 
                          backgroundColor: '#f0f8ff',
                          color: '#0073e6',
                          fontFamily: 'Arial, sans-serif',
                          border: '1px solid #0073e6'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 text-white">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 text-white text-sm transition-colors hover:opacity-80"
                    style={{ 
                      backgroundColor: '#333',
                      color: 'white',
                      fontFamily: 'Arial, sans-serif',
                      borderRadius: '6px',
                      textDecoration: 'none'
                    }}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                  </a>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 text-sm transition-colors hover:opacity-80"
                    style={{ 
                      backgroundColor: '#0073e6',
                      color: 'white',
                      
                      fontFamily: 'Arial, sans-serif',
                      borderRadius: '6px',
                      textDecoration: 'none'
                    }}
                  >
                    <ExternalLink className="h-4 w-4 mr-2 text-white" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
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
            Want to see more of my work?
          </p>
          <a
            href="https://github.com/kanishka0103"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3  text-lg  transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200"
            style={{ 
              backgroundColor: '#0073e6',
              color: 'black',
              fontFamily: 'Arial, sans-serif',
              borderRadius: '30px',
              textDecoration: 'none'
            }}
          >
            <Github className="h-5 w-5 mr-2 text-white" />
            <h1>View GitHub Profile</h1>
          </a>
        </div>
      </div>
    </section>
  );
}