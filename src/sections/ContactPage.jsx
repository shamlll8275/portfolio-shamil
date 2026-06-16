import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Phone, User, BookOpen, MessageSquare, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/socials';
import Magnetic from '../components/Magnetic';
import './ContactPage.css';

// Custom Brand SVGs for official premium look
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="social-svg-icon">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="social-svg-icon">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="social-svg-icon">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

// Card with custom mouse glow overlay
const CardGlow = ({ children, className = '' }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <div
      className={`glass contact-card-glow ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="mouse-glow-overlay"
        style={{
          background: `radial-gradient(circle 250px at ${coords.x}px ${coords.y}px, rgba(212, 175, 55, 0.15), transparent 80%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />
      <div className="card-inner-content">
        {children}
      </div>
    </div>
  );
};

const ContactPage = ({ navigateToPage }) => {
  const [formValues, setFormValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
    // Clear errors as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (formStatus.type) {
      setFormStatus({ type: '', message: '' });
    }
  };

  // Form Validation
  const validateForm = () => {
    let tempErrors = {};
    if (!formValues.name.trim()) tempErrors.name = 'Name is required';
    if (!formValues.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formValues.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formValues.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formValues.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      await emailjs.send(
        'service_0522',
        'template_s5h244k',
        {
          from_name: formValues.name,
          from_email: formValues.email,
          subject: formValues.subject,
          message: formValues.message,
        },
        'vePyisQ3Yud-n4tyH'
      );

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormValues({ name: '', email: '', subject: '', message: '' });
      setFormStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
    } catch (error) {
      console.error('EmailJS error:', error);
      setIsSubmitting(false);
      setFormStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
    }
  };

  // WhatsApp Prefilled Text Construction
  const encodedMessage = encodeURIComponent("Hello Muhammed Shamil, I visited your portfolio and would like to work with you.");
  const whatsAppUrl = `https://wa.me/${SOCIAL_LINKS.whatsapp}?text=${encodedMessage}`;

  return (
    <motion.section 
      className="contact-page-section"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Decorative Blur Blobs */}
      <motion.div 
        className="floating-blob contact-blob-1"
        animate={{
          y: [0, 50, 0],
          x: [0, 30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="floating-blob contact-blob-2"
        animate={{
          y: [0, -60, 0],
          x: [0, -40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container contact-page-container">
        
        {/* Back Button */}
        <motion.div 
          className="back-btn-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <button onClick={() => navigateToPage('home')} className="back-link-btn btn-outline">
            <ArrowLeft size={16} /> Back to Home
          </button>
        </motion.div>

        {/* Hero Title and Subtitle */}
        <div className="contact-page-header">
          <motion.h1 
            className="contact-title display-font"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            Let's Create <span className="text-outline">Something Amazing</span> Together
          </motion.h1>
          <motion.p 
            className="contact-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Whether you need a website, video production, content creation, or a creative collaboration, I'm always open to discussing new opportunities.
          </motion.p>
        </div>

        {/* Contact Page Grid Layout */}
        <div className="contact-grid-layout">
          
          {/* Left Column: Cards */}
          <div className="contact-sidebar">
            
            {/* Availability Status Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <CardGlow className="availability-card">
                <div className="status-badge-container">
                  <span className="pulse-indicator"></span>
                  <span className="status-label font-syne">Available for Freelance Projects</span>
                </div>
                <div className="availability-list">
                  <div className="availability-item">
                    <span className="bullet"></span>
                    <span>Web Development</span>
                  </div>
                  <div className="availability-item">
                    <span className="bullet"></span>
                    <span>Video Editing</span>
                  </div>
                  <div className="availability-item">
                    <span className="bullet"></span>
                    <span>Cinematic Content Creation</span>
                  </div>
                  <div className="availability-item">
                    <span className="bullet"></span>
                    <span>Brand Collaborations</span>
                  </div>
                </div>
              </CardGlow>
            </motion.div>

            {/* Direct Contact Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            >
              <CardGlow className="contact-details-card">
                <div className="details-card-header">
                  <h3>Direct Contact</h3>
                  <p>Connect directly via phone or email for consultations and project inquiries.</p>
                </div>
                <div className="contact-details-list">
                  <div className="contact-detail-item">
                    <span className="contact-detail-icon"><Phone size={18} /></span>
                    <div>
                      <span className="contact-detail-label">Phone</span>
                      <a href="tel:+919746768275" className="contact-detail-link">+91 97467 68275</a>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <span className="contact-detail-icon"><Mail size={18} /></span>
                    <div>
                      <span className="contact-detail-label">Primary Email</span>
                      <a href="mailto:muhammedshamil8275@gmail.com" className="contact-detail-link">muhammedshamil8275@gmail.com</a>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <span className="contact-detail-icon"><Mail size={18} /></span>
                    <div>
                      <span className="contact-detail-label">Development Email</span>
                      <a href="mailto:0522develop@gmail.com" className="contact-detail-link">0522develop@gmail.com</a>
                    </div>
                  </div>
                </div>
              </CardGlow>
            </motion.div>

            {/* Social Connection Cards */}
            <div className="social-cards-grid">
              
              {/* Instagram Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <CardGlow className="social-card instagram-card">
                  <div className="card-header-icon instagram">
                    <InstagramIcon />
                  </div>
                  <h3 className="card-social-title">Instagram</h3>
                  <p className="card-social-text">Follow me on Instagram</p>
                  <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="card-social-btn">
                    Visit Instagram <ArrowRight size={14} />
                  </a>
                </CardGlow>
              </motion.div>

              {/* Facebook Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <CardGlow className="social-card facebook-card">
                  <div className="card-header-icon facebook">
                    <FacebookIcon />
                  </div>
                  <h3 className="card-social-title">Facebook</h3>
                  <p className="card-social-text">Connect with me on Facebook</p>
                  <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="card-social-btn">
                    Visit Facebook <ArrowRight size={14} />
                  </a>
                </CardGlow>
              </motion.div>

              {/* WhatsApp Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <CardGlow className="social-card whatsapp-card">
                  <div className="card-header-icon whatsapp">
                    <WhatsAppIcon />
                  </div>
                  <h3 className="card-social-title">WhatsApp</h3>
                  <p className="card-social-text">Message me directly</p>
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="card-social-btn">
                    Chat on WhatsApp <ArrowRight size={14} />
                  </a>
                </CardGlow>
              </motion.div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <motion.div 
            className="contact-form-container"
            id="contact-form"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <CardGlow className="form-card">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="contact-form-fields"
                    onSubmit={handleSubmit}
                    className="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h2 className="form-title display-font">Send a Message</h2>
                    
                    {/* Name Input */}
                    <div className="form-group">
                      <label htmlFor="name" className={formValues.name ? 'active' : ''}>
                        <User size={16} /> Name
                      </label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name"
                        value={formValues.name}
                        onChange={handleChange}
                        className={`form-input ${errors.name ? 'error-border' : ''}`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    {/* Email Input */}
                    <div className="form-group">
                      <label htmlFor="email" className={formValues.email ? 'active' : ''}>
                        <Mail size={16} /> Email Address
                      </label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email"
                        value={formValues.email}
                        onChange={handleChange}
                        className={`form-input ${errors.email ? 'error-border' : ''}`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    {/* Subject Input */}
                    <div className="form-group">
                      <label htmlFor="subject" className={formValues.subject ? 'active' : ''}>
                        <BookOpen size={16} /> Subject
                      </label>
                      <input 
                        type="text" 
                        id="subject" 
                        name="subject"
                        value={formValues.subject}
                        onChange={handleChange}
                        className={`form-input ${errors.subject ? 'error-border' : ''}`}
                        placeholder="Project Inquiry"
                      />
                      {errors.subject && <span className="error-text">{errors.subject}</span>}
                    </div>

                    {/* Message Input */}
                    <div className="form-group">
                      <label htmlFor="message" className={formValues.message ? 'active' : ''}>
                        <MessageSquare size={16} /> Message
                      </label>
                      <textarea 
                        id="message" 
                        name="message"
                        value={formValues.message}
                        onChange={handleChange}
                        className={`form-input form-textarea ${errors.message ? 'error-border' : ''}`}
                        placeholder="Tell me about your project..."
                        rows="5"
                      ></textarea>
                      {errors.message && <span className="error-text">{errors.message}</span>}
                    </div>

                    {formStatus.message && (
                      <div className={`form-status-message ${formStatus.type === 'success' ? 'success-text' : 'error-text'}`}>
                        {formStatus.message}
                      </div>
                    )}

                    {/* Submit Button */}
                    <div className="form-submit-container">
                      <Magnetic>
                        <button 
                          type="submit" 
                          className="btn-primary form-submit-btn" 
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="spinner"></span> Sending...
                            </>
                          ) : (
                            <>
                              Send Message <ArrowRight size={18} />
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="contact-success-fields"
                    className="form-success-state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 12 }}
                  >
                    <div className="success-icon-wrapper">
                      <CheckCircle size={64} className="success-checkmark" />
                    </div>
                    <h2 className="success-title display-font">Message Sent!</h2>
                    <p className="success-text">
                      Thank you for reaching out, Muhammed Shamil will get back to you as soon as possible.
                    </p>
                    <div className="success-actions">
                      <Magnetic>
                        <button onClick={() => setIsSuccess(false)} className="btn-outline">
                          Send Another Message
                        </button>
                      </Magnetic>
                      <Magnetic>
                        <button onClick={() => navigateToPage('home')} className="btn-primary">
                          Back to Home
                        </button>
                      </Magnetic>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardGlow>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default ContactPage;
