import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Moon, Sun, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import Magnetic from './Magnetic';
import './Navbar.css';

const Navbar = ({ navigateToPage, currentPage }) => {
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navItems = [
    { name: 'Films', href: '#films', target: 'films' },
    { name: 'About', href: '#about', target: 'about' },
    { name: 'Services', href: '#services', target: 'services' },
    { name: 'Contact', href: '#contact', target: 'contact' },
  ];

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    if (item.target === 'contact') {
      navigateToPage('contact');
    } else if (item.target === 'services') {
      navigateToPage('services');
    } else {
      navigateToPage('home', item.target);
    }
  };

  return (
    <motion.nav
      className={`navbar-container ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100, x: '-50%' }}
      animate={{ y: 20, x: '-50%' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar glass">
        <div className="nav-logo" onClick={() => navigateToPage('home')} style={{ cursor: 'pointer' }}>
          <img src="/logo.jpeg" alt="Muhammed Shamil" className="logo-img" />
          <span className="logo-text">MUHAMMED SHAMIL</span>
        </div>

        <div className="nav-links">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              onClick={(e) => handleLinkClick(e, item)}
              className={`nav-link ${currentPage === item.target ? 'active' : ''}`}
              style={currentPage === item.target ? { opacity: 1, color: 'var(--accent)' } : {}}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <Magnetic>
            <button 
              onClick={() => navigateToPage('contact')} 
              className="nav-cta btn-primary navbar-cta-btn"
              style={{ cursor: 'pointer' }}
            >
              Let's Work <ArrowUpRight size={16} />
            </button>
          </Magnetic>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

