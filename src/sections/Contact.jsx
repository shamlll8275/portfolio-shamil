import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import './Contact.css';

const Contact = ({ navigateToPage }) => {
  return (
    <section className="contact section" id="contact-cta">
      <div className="container">
        <motion.div 
          className="contact-card glass"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="display-font">Ready to Build Something Great?</h2>
          <div className="contact-btns">
            <Magnetic>
              <button 
                onClick={() => navigateToPage('contact')} 
                className="btn-primary lets-talk-btn"
              >
                Let's Talk <ArrowUpRight size={18} />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
