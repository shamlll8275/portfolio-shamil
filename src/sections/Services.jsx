import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const Services = () => {
  const services = [
    "Web Design", "Landing Pages", "Portfolio Websites", 
    "Brand Websites", "Video Editing", "Cinematic Content Creation", 
    "Creative Direction"
  ];

  return (
    <section className="services section" id="services">
      <div className="container">
        <h2 className="section-title display-font">Services</h2>
        <div className="services-grid">
          {services.map((service, i) => (
            <motion.div 
              key={service}
              className="service-card glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, backgroundColor: 'var(--text)', color: 'var(--background)' }}
            >
              <span className="service-index">0{i + 1}</span>
              <h3 className="display-font">{service}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
