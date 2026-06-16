import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item glass">
      <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="display-font">{question}</h3>
        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { question: "What projects do you accept?", answer: "I specialize in premium web design and cinematic video production for brands that value storytelling." },
    { question: "What is your typical timeline?", answer: "Web projects usually take 4-8 weeks, while film projects vary based on the scope of production." },
    { question: "Do you work with international clients?", answer: "Yes, I collaborate with brands and creators globally." }
  ];

  return (
    <section className="faq section">
      <div className="container">
        <h2 className="section-title display-font">FAQ</h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
