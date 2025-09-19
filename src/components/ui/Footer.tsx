import { Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#f4f4f4' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Left side - Copyright */}
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p 
              className="text-base"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#333'
              }}
            >
              © {currentYear} Kanishka Sharma. All rights reserved.
            </p>
            <p 
              className="text-sm mt-1 flex items-center justify-center md:justify-start"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#666'
              }}
            >
              Made with <Heart className="h-4 w-4 mx-1" style={{ color: '#e74c3c' }} /> using React & Tailwind CSS
            </p>
          </div>

          {/* Center - Quick Links */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Projects', href: '#projects' },
              { label: 'Contact', href: '#contact' }
            ].map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-sm transition-colors hover:underline"
                style={{ 
                  fontFamily: 'Arial, sans-serif',
                  color: '#0073e6',
                  textDecoration: 'none'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector(link.href);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side - Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center text-sm transition-all duration-300 hover:scale-105 focus:outline-none"
            style={{ 
              fontFamily: 'Arial, sans-serif',
              color: '#0073e6'
            }}
          >
            <ArrowUp className="h-4 w-4 mr-1" />
            Back to top
          </button>
        </div>

        {/* Bottom border */}
        <div className="mt-8 pt-8 border-t border-gray-300">
          <div className="text-center">
            <p 
              className="text-sm"
              style={{ 
                fontFamily: 'Arial, sans-serif',
                color: '#666'
              }}
            >
              Interested in the source code? This portfolio is open source and available on{' '}
              <a 
                href="https://github.com/kanishka-sharma/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:underline"
                style={{ color: '#0073e6', textDecoration: 'none' }}
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}