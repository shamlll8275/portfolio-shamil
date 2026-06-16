import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import HeroStatement from './sections/HeroStatement';
import About from './sections/About';
import Projects from './sections/Projects';
import Films from './sections/Films';
import ContactCTA from './sections/Contact';
import ContactPage from './sections/ContactPage';
import ServicesPage from './sections/ServicesPage';
import Footer from './sections/Footer';
import CustomCursor from './components/CustomCursor';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Handle routing based on pathname and hash on load and popstate
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      if (path === '/services') {
        setCurrentPage('services');
        window.scrollTo(0, 0);
      } else if (path === '/contact' || hash === '#contact') {
        setCurrentPage('contact');
        window.scrollTo(0, 0);
      } else if (path === '/about') {
        setCurrentPage('home');
        window.scrollTo(0, 0);
        setTimeout(() => {
          const element = document.getElementById('about');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      } else {
        setCurrentPage('home');
        if (hash) {
          const sectionId = hash.substring(1);
          setTimeout(() => {
            const element = document.getElementById(sectionId);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 150);
        }
      }
    };

    // Listen to popstate (browser back/forward button clicks)
    window.addEventListener('popstate', handleLocationChange);
    // Listen to hash changes (for internal links)
    window.addEventListener('hashchange', handleLocationChange);

    // Initial routing setup
    handleLocationChange();

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateToPage = (targetPage, sectionId = null) => {
    if (targetPage === 'about') {
      setCurrentPage('home');
      window.history.pushState({ page: 'about' }, '', '/about');
      setTimeout(() => {
        const element = document.getElementById('about');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
      return;
    }
    if (targetPage === 'services') {
      setCurrentPage('services');
      window.history.pushState({ page: 'services' }, '', '/services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetPage === 'contact') {
      setCurrentPage('contact');
      window.history.pushState({ page: 'contact' }, '', '/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('home');
      window.history.pushState({ page: 'home' }, '', '/');
      if (sectionId) {
        window.location.hash = sectionId;
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="app">
      <CustomCursor />
      <Navbar navigateToPage={navigateToPage} currentPage={currentPage} />
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <HeroStatement navigateToPage={navigateToPage} />
              <About />
              <Projects />
              <Films />
              <ContactCTA navigateToPage={navigateToPage} />
            </motion.div>
          )}
          {currentPage === 'services' && (
            <ServicesPage key="services-page" navigateToPage={navigateToPage} />
          )}
          {currentPage === 'contact' && (
            <ContactPage key="contact-page" navigateToPage={navigateToPage} />
          )}
        </AnimatePresence>
      </main>
      <Footer navigateToPage={navigateToPage} />
    </div>
  );
}

export default App;

