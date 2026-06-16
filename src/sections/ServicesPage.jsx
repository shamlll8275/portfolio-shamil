import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import ContactCTA from './Contact';
import './ServicesPage.css';

// FAQ Accordion Item component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item glass ${isOpen ? 'active' : ''}`}>
      <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="display-font">{question}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="faq-icon"
        >
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="faq-answer-content">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ServicesPage = ({ navigateToPage }) => {
  // 1. Services data
  const services = [
    { title: "Web Design", desc: "Premium, responsive custom interfaces designed to captivate your audience." },
    { title: "Landing Pages", desc: "High-converting, bespoke layouts crafted to drive actions and tell a clean story." },
    { title: "Portfolio Websites", desc: "Elegant digital stages built for creators and professionals to show their work." },
    { title: "Brand Websites", desc: "Immersive identity-focused sites built to translate your values into a digital home." },
    { title: "Video Editing", desc: "Cinematic rhythm, pacing, and color grading that transform raw footage into visual stories." },
    { title: "Cinematic Content Creation", desc: "High-impact visual assets designed to showcase products, spaces, or emotions." },
    { title: "Creative Direction", desc: "End-to-end alignment of visual styling, concepts, and narratives for cohesive brands." }
  ];

  // 2. Process data (redesigned as premium vertical timeline)
  const steps = [
    { title: "Discover", number: "01", desc: "Understanding your vision, business goals, and defining the target audience." },
    { title: "Strategy", number: "02", desc: "Mapping out the creative path, wireframes, and design structures." },
    { title: "Design", number: "03", desc: "Crafting a luxury visual experience with pixel-perfect attention to detail." },
    { title: "Create", number: "04", desc: "Bringing the visuals to life using clean code and cinematic post-production." },
    { title: "Deliver", number: "05", desc: "Launching the final masterpiece and ensuring seamless integration." }
  ];

  // 3. Skills/Tools data
  const webSkills = ["Figma", "HTML", "CSS", "JavaScript", "React", "WordPress"];
  const visualSkills = ["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop"];

  // 4. FAQ data
  const faqs = [
    { question: "What projects do you accept?", answer: "I specialize in premium web design and cinematic video production for brands that value storytelling." },
    { question: "What is your typical timeline?", answer: "Web projects usually take 4-8 weeks, while film projects vary based on the scope of production." },
    { question: "Do you work with international clients?", answer: "Yes, I collaborate with brands and creators globally." }
  ];

  return (
    <motion.div 
      className="services-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Premium Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content">
            <motion.span 
              className="services-hero-badge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              My Services
            </motion.span>
            <motion.h1 
              className="display-font services-hero-title"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              Services & Creative Process
            </motion.h1>
            <motion.p 
              className="services-hero-subtitle"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            >
              Helping brands and individuals build meaningful digital experiences through web design, visual storytelling, and cinematic content.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Cards Section */}
      <section className="services-list-section section dark-bg" id="services">
        <div className="container">
          <div className="section-header-centered">
            <span className="services-badge-mini">Capabilities</span>
            <h2 className="section-title display-font">Core Services</h2>
          </div>
          <div className="services-page-grid">
            {services.map((service, i) => (
              <motion.div 
                key={service.title}
                className="service-page-card glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                whileHover={{ y: -10, borderColor: 'var(--accent)', boxShadow: '0 15px 35px rgba(212, 175, 55, 0.1)' }}
              >
                <div className="service-card-top">
                  <span className="service-page-index">0{i + 1}</span>
                  <div className="service-card-glow"></div>
                </div>
                <div className="service-card-bottom">
                  <h3 className="display-font">{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Vertical Timeline Section */}
      <section className="process-timeline-section section" id="process">
        <div className="container">
          <div className="section-header-centered">
            <span className="services-badge-mini">Creative Approach</span>
            <h2 className="section-title display-font">My Process</h2>
          </div>
          
          <div className="vertical-timeline-container">
            {/* The vertical timeline track line */}
            <div className="vertical-timeline-line"></div>
            
            {steps.map((step, i) => (
              <motion.div 
                key={step.title}
                className={`timeline-step-row ${i % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="timeline-node">
                  <div className="node-pulse"></div>
                </div>
                
                <div className="timeline-step-card glass">
                  <div className="step-card-header">
                    <span className="step-card-number">{step.number}</span>
                    <h3 className="display-font">{step.title}</h3>
                  </div>
                  <p className="step-card-desc">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Software & Tools Section */}
      <section className="software-section section dark-bg" id="tools">
        <div className="container">
          <div className="section-header-centered">
            <span className="services-badge-mini">Expertise</span>
            <h2 className="section-title display-font">Tools & Software</h2>
          </div>

          <div className="software-grid">
            {/* Web Design Column */}
            <motion.div 
              className="software-column glass"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="display-font column-title">Web Design</h3>
              <div className="software-cards-list">
                {webSkills.map((skill) => (
                  <motion.div 
                    key={skill} 
                    className="software-item-card"
                    whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
                  >
                    <span className="software-name">{skill}</span>
                    <span className="software-glow"></span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual Storytelling Column */}
            <motion.div 
              className="software-column glass"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="display-font column-title">Visual Storytelling</h3>
              <div className="software-cards-list">
                {visualSkills.map((skill) => (
                  <motion.div 
                    key={skill} 
                    className="software-item-card"
                    whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
                  >
                    <span className="software-name">{skill}</span>
                    <span className="software-glow"></span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section section" id="faq">
        <div className="container">
          <div className="section-header-centered">
            <span className="services-badge-mini">FAQ</span>
            <h2 className="section-title display-font">Frequently Asked Questions</h2>
          </div>
          <div className="faq-accordion-list">
            {faqs.map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Final Contact CTA */}
      <ContactCTA navigateToPage={navigateToPage} />
    </motion.div>
  );
};

export default ServicesPage;
