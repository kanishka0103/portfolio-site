import { ChevronDown } from 'lucide-react';

interface LandingProps {
  onEnterPortfolio: () => void;
}

export default function Landing({ onEnterPortfolio }: LandingProps) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 relative">
      <div className="text-center px-4 sm:px-6 lg:px-8">
        <h1 
          className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-wide"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#797878',
            fontWeight: '600'
          }}
        >
          Kanishka Sharma
        </h1>
        
        <p 
          className="text-xl md:text-2xl lg:text-3xl mb-12 tracking-wide"
          style={{ 
            fontFamily: 'Arial, sans-serif',
            color: '#333'
          }}
        >
          Final-year Electronics &amp; Telecommunication Undergraduate | MERN Developer
        </p>
        
        <button
          onClick={onEnterPortfolio}
          className="px-8 py-4 text-lg md:text-xl transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200"
          style={{ 
            backgroundColor: '#0073e6',
            color: 'white',
            fontFamily: 'Arial, sans-serif',
            borderRadius: '50px',
            border: 'none'
          }}
        >
          Enter Portfolio
        </button>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8" style={{ color: '#797878' }} />
      </div>
    </section>
  );
}