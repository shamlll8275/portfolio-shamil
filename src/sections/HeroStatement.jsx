import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from '../components/Magnetic';
import './HeroStatement.css';

const HeroStatement = ({ navigateToPage }) => {
  return (
    <section className="hero-statement-section">
      <div className="container">
        <motion.div 
          className="statement-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="statement-text">
            I design digital experiences and create cinematic content that connect people with brands.
          </p>
          <div className="statement-btns">
            <Magnetic>
              <button 
                onClick={() => navigateToPage('contact')} 
                className="btn-primary"
                style={{ cursor: 'pointer' }}
              >
                Let's Work Together
              </button>
            </Magnetic>
            <Magnetic>
              <button 
                onClick={() => navigateToPage('home', 'films')} 
                className="btn-outline"
                style={{ cursor: 'pointer' }}
              >
                Watch My Films
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroStatement;

