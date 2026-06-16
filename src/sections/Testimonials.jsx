import React from 'react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    { name: "Sarah Johnson", role: "CEO @ Visionary", text: "Working with Shamil was a game-changer for our brand. His eye for detail and storytelling is unmatched." },
    { name: "David Chen", role: "Founder @ TechStream", text: "The website Shamil designed is not just beautiful; it's a powerful tool that has significantly boosted our engagement." }
  ];

  return (
    <section className="testimonials section">
      <div className="container">
        <h2 className="section-title display-font">Testimonials</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              className="testimonial-card glass"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <span className="author-name display-font">{t.name}</span>
                <span className="author-role">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
