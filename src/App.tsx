import { useState, useEffect } from 'react';
import Navbar from './components/ui/Navbar';
import Landing from './components/ui/Landing';
import Home from './components/ui/Home';
import Education from './components/ui/Education';
import Projects from './components/ui/Projects';
import TechnicalSkills from './components/ui/TechnicalSkills';
import Achievements from './components/ui/Achievements';
import Responsibility from './components/ui/Responsibility';
import Contact from './components/ui/Contact';
import Footer from './components/ui/Footer';

export default function App() {
  const [currentSection, setCurrentSection] = useState('landing');
  const [showLanding, setShowLanding] = useState(true);

  // Handle smooth scrolling to sections
  const navigateToSection = (sectionId: string) => {
    if (sectionId === 'landing') {
      setShowLanding(true);
      setCurrentSection('landing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    setShowLanding(false);
    setCurrentSection(sectionId);
    
    // Small delay to ensure the section is rendered before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbarHeight = 64; // Height of fixed navbar
        const elementPosition = element.offsetTop - navbarHeight;
        window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleEnterPortfolio = () => {
    setShowLanding(false);
    setCurrentSection('home');
    setTimeout(() => {
      const homeElement = document.getElementById('home');
      if (homeElement) {
        const navbarHeight = 64;
        const elementPosition = homeElement.offsetTop - navbarHeight;
        window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      }
    }, 100);
  };

  // Track scroll position to highlight active nav item
  useEffect(() => {
    if (showLanding) return;

    const handleScroll = () => {
      const sections = ['home', 'education', 'projects', 'skills', 'achievements', 'responsibility', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for navbar

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showLanding]);

  // Apply custom font styles to override defaults
  useEffect(() => {
    // Add Arial font family to the document
    const style = document.createElement('style');
    style.textContent = `
      * {
        font-family: Arial, sans-serif !important;
      }
      
      /* Custom styles for headings to match design requirements */
      h1, h2, h3, h4, h5, h6 {
        color: #797878 !important;
        font-family: Arial, sans-serif !important;
      }
      
      /* Body text styling */
      p, span, div {
        color: #333 !important;
        font-family: Arial, sans-serif !important;
      }
      
      /* Link styling */
      a {
        color: #0073e6 !important;
        font-family: Arial, sans-serif !important;
      }
      
      /* Smooth scrolling */
      html {
        scroll-behavior: smooth;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Landing Page */}
      {showLanding && (
        <Landing onEnterPortfolio={handleEnterPortfolio} />
      )}

      {/* Main Portfolio Content */}
      {!showLanding && (
        <>
          <Navbar 
            activeSection={currentSection} 
            onNavigate={navigateToSection} 
          />
          
          <main>
            <Home />
            <Education />
            <Projects />
            <TechnicalSkills />
            <Achievements />
            <Responsibility />
            <Contact />
          </main>
          
          <Footer />
        </>
      )}
    </div>
  );
}