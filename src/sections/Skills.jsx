import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const webSkills = ["Figma", "HTML", "CSS", "JavaScript", "React", "WordPress"];
  const visualSkills = ["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop"];

  return (
    <section className="skills section">
      <div className="container">
        <div className="skills-grid">
          <div className="skills-column">
            <h3 className="display-font skill-cat">Web Design</h3>
            <div className="skill-list">
              {webSkills.map(skill => (
                <div key={skill} className="skill-item">
                  <span>{skill}</span>
                  <motion.div 
                    className="skill-bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  >
                    <div className="skill-inner"></div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skills-column">
            <h3 className="display-font skill-cat">Visual Storytelling</h3>
            <div className="skill-list">
              {visualSkills.map(skill => (
                <div key={skill} className="skill-item">
                  <span>{skill}</span>
                  <motion.div 
                    className="skill-bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  >
                    <div className="skill-inner"></div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
