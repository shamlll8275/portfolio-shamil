import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-header">
            <h2 className="section-title display-font">About Me</h2>
          </div>
          
          <div className="about-row">
            <motion.div 
              className="about-image-block"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="about-image-wrapper glass">
                <img src="/webpartpic.png" alt="Web Designer Portfolio" className="about-img" />
              </div>
            </motion.div>
            
            <motion.div 
              className="about-text-block"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h3 className="display-font">Web Designer</h3>
              <p>
                I craft premium digital experiences combining responsive layout and front-end craftsmanship. 
                With a strong focus on UI/UX thinking and creative problem-solving, I design pixel-perfect 
                websites that are visually stunning, functionally seamless, and built to elevate brand presence.
              </p>
            </motion.div>
          </div>
 
          <div className="about-row reverse">
            <motion.div 
              className="about-text-block"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h3 className="display-font">Visual Storyteller</h3>
              <p>
                Beyond the screen, I create cinematic visual narratives through emotion-driven filmmaking 
                and creative direction. From high-impact video creation to cohesive brand storytelling, 
                I design visual experiences that capture attention, convey deep emotion, and leave a lasting impression.
              </p>
            </motion.div>
 
            <motion.div 
              className="about-image-block"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="about-image-wrapper glass">
                <img src="/storypartpic.png" alt="Visual Storyteller Portfolio" className="about-img" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
