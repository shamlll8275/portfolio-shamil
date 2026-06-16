import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './Projects.css';

const ProjectCard = ({ title, category, description, index }) => (
  <motion.div 
    className="project-card"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.2 }}
  >
    <div className="project-image glass">
      <img src={`https://picsum.photos/800/600?random=${index}`} alt={title} />
      <div className="project-overlay">
        <a href="#" className="visit-btn">Visit Project <ArrowUpRight size={20} /></a>
      </div>
    </div>
    <div className="project-info">
      <span className="project-category">{category}</span>
      <h3 className="display-font">{title}</h3>
      <p>{description}</p>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: "Lumina Digital",
      category: "E-Commerce / Brand",
      description: "A premium minimalist e-commerce experience for high-end fashion."
    },
    {
      title: "Vanguard Studio",
      category: "Portfolio / Agency",
      description: "A collaborative platform for innovative visual creators."
    }
  ];

  return (
    <section className="projects section" id="work">
      <div className="container">
        <h2 className="section-title display-font">Selected Web Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <ProjectCard key={i} {...proj} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
