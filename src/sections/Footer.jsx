import React from 'react';
import { SOCIAL_LINKS } from '../config/socials';
import './Footer.css';

const Footer = ({ navigateToPage }) => {
  const handleNavClick = (e, target) => {
    e.preventDefault();
    if (target === 'contact') {
      navigateToPage('contact');
    } else {
      navigateToPage('home', target);
    }
  };

  const encodedMessage = encodeURIComponent("Hello Muhammed Shamil, I visited your portfolio and would like to work with you.");
  const whatsAppUrl = `https://wa.me/${SOCIAL_LINKS.whatsapp}?text=${encodedMessage}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <h1 
            className="footer-logo display-font" 
            onClick={() => navigateToPage('about')}
            style={{ cursor: 'pointer' }}
          >
            MUHAMMED SHAMIL
          </h1>
          <div className="footer-nav">
            <a href="#work" onClick={(e) => handleNavClick(e, 'work')}>Work</a>
            <a href="#films" onClick={(e) => handleNavClick(e, 'films')}>Films</a>
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a>
            <a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Services</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 MUHAMMED SHAMIL. ALL RIGHTS RESERVED.</p>
          <div className="footer-socials">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

