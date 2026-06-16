import React from 'react';
import { motion } from 'framer-motion';
import './Process.css';

const Process = () => {
  const steps = [
    { title: "Discover", desc: "Understanding your vision and goals." },
    { title: "Strategy", desc: "Mapping out the creative path." },
    { title: "Design", desc: "Crafting the visual experience." },
    { title: "Create", desc: "Bringing the story to life." },
    { title: "Deliver", desc: "Launching the final masterpiece." }
  ];

  return (
    <section className="process section">
      <div className="container">
        <h2 className="section-title display-font">My Process</h2>
        <div className="process-timeline">
          {steps.map((step, i) => (
            <motion.div 
              key={step.title}
              className="process-step"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="step-number">0{i + 1}</div>
              <div className="step-content">
                <h3 className="display-font">{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
