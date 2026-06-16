import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="hero">
      <div className="container hero-container">
        <motion.div 
          className="hero-top-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <span>I'm Muhammed Shamil, a creator from India.</span>
        </motion.div>

        <div className="hero-content">
          <motion.div 
            className="hero-image-wrapper"
            style={{ y: y2, x: '-50%' }}
            initial={{ scale: 0.9, opacity: 0, x: '-50%' }}
            animate={{ scale: 1, opacity: 1, x: '-50%' }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src="/shamil1.png" alt="Muhammed Shamil" className="hero-image" />
            <div className="hero-lighting"></div>
          </motion.div>

          <motion.h1 
            className="hero-title display-font"
            style={{ y: y1 }}
          >
            <motion.span 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              Web Designer
            </motion.span>
            <motion.span 
              className="text-outline"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
              & Visual Storyteller
            </motion.span>
          </motion.h1>
        </div>


        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={24} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
