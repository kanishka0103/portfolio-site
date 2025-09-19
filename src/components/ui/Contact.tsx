import { useState } from 'react';
import { Mail, Linkedin, Github, Globe, Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'kanishkas602@gmail.com',
      href: 'mailto:kanishkas602@gmail.com',
      color: '#EA4335'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'kanishka-sharma-0ba336256',
      href: 'https://www.linkedin.com/in/kanishka-sharma-0ba336256',
      color: '#0077B5'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'kanishka0103',
      href: 'https://github.com/kanishka0103',
      color: '#333'
    },
    {
      icon: Globe,
      label: 'Portfolio',
      value: 'portfolio-kdki.onrender.com',
      href: 'https://portfolio-kdki.onrender.com',
      color: '#0073e6'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="text-4xl md:text-5xl text-center mb-16"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878'
          }}
        >
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 
              className="text-3xl mb-8"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#797878'
              }}
            >
              Let's Connect
            </h3>
            
            <p 
              className="text-lg mb-8 leading-relaxed"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#333',
                lineHeight: '1.8'
              }}
            >
              I'm always excited to discuss new opportunities, collaborate on interesting projects, 
              or simply connect with fellow developers and tech enthusiasts. Whether you have a 
              project in mind, want to discuss technology, or just want to say hello, I'd love to hear from you!
            </p>

            <div className="space-y-6">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3" style={{ color: '#0073e6' }} />
                <span 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Indore, Madhya Pradesh, India
                </span>
              </div>
              
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3" style={{ color: '#0073e6' }} />
                <span 
                  className="text-base"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Available for remote work & relocation
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <h4 
                className="text-xl mb-6"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#797878'
                }}
              >
                Find me online
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors hover:scale-105"
                  >
                    <div 
                      className="p-2 rounded-full mr-4"
                      style={{ backgroundColor: `${link.color}20` }}
                    >
                      <link.icon className="h-5 w-5" style={{ color: link.color }} />
                    </div>
                    <div>
                      <div 
                        className="text-sm"
                        style={{ 
                          fontFamily: 'Arial, sans-serif',
                          color: link.color
                        }}
                      >
                        {link.label}
                      </div>
                      <div 
                        className="text-sm"
                        style={{ 
                          fontFamily: 'Arial, sans-serif',
                          color: '#666'
                        }}
                      >
                        {link.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 
              className="text-3xl mb-8"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#797878'
              }}
            >
              Send me a message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name"
                  className="block text-sm mb-2"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-colors"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    borderColor: '#ddd'
                  }}
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label 
                  htmlFor="email"
                  className="block text-sm mb-2"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-colors"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    borderColor: '#ddd'
                  }}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label 
                  htmlFor="message"
                  className="block text-sm mb-2"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    color: '#333'
                  }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-colors resize-vertical"
                  style={{ 
                    fontFamily: 'Arial, sans-serif',
                    borderColor: '#ddd'
                  }}
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center px-6 py-3 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200"
                style={{ 
                  backgroundColor: '#0073e6',
                  color: 'white',
                  fontFamily: 'Arial, sans-serif',
                  borderRadius: '8px',
                  border: 'none'
                }}
              >
                <Send className="h-5 w-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-lg p-8">
            <h4 
              className="text-2xl mb-4"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#797878'
              }}
            >
              Open to Opportunities
            </h4>
            <p 
              className="text-lg leading-relaxed max-w-3xl mx-auto"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#333',
                lineHeight: '1.8'
              }}
            >
              I'm currently looking for new opportunities in full-stack development, software engineering, 
              or backend development roles. If you're looking for a passionate developer who loves to learn 
              and create innovative solutions, let's talk!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}