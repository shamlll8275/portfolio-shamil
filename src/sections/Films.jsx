import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import './Films.css';

const FilmCard = ({ title, category, story, videoUrl, index, onPlay }) => {
  // Generate video thumbnail URL from Cloudinary video URL by replacing .mp4 with .jpg
  const thumbnailUrl = videoUrl.replace(/\.mp4$/, '.jpg');

  return (
    <motion.div 
      className="film-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
    >
      <div className="film-thumbnail" onClick={() => onPlay(videoUrl, title)}>
        <img 
          src={thumbnailUrl} 
          alt={title} 
          loading="lazy" 
          className="film-image"
        />
        <div className="film-overlay"></div>
        <div className="film-play-btn" aria-label={`Play ${title}`}>
          <Play fill="white" size={32} className="play-icon" />
        </div>
      </div>
      <div className="film-content">
        <span className="film-category">{category}</span>
        <h3 className="display-font">{title}</h3>
        <p className="film-story">{story}</p>
      </div>
    </motion.div>
  );
};

const Films = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const films = [
    {
      title: "HAPPINESS",
      category: "Visual Storytelling",
      story: "A celebration of genuine emotions, beautiful moments, and unforgettable memories captured through a cinematic lens.",
      videoUrl: "https://res.cloudinary.com/duc2lmimb/video/upload/v1781343217/model_a303iz.mp4"
    },
    {
      title: "CINEMATIC",
      category: "Creative Film",
      story: "A cinematic visual experience focused on atmosphere, movement, composition, and storytelling.",
      videoUrl: "https://res.cloudinary.com/duc2lmimb/video/upload/v1781343078/camera_thbil0.mp4"
    }
  ];

  const handlePlayVideo = (url, title) => {
    setActiveVideo({ url, title });
  };

  const handleCloseVideo = () => {
    setActiveVideo(null);
  };

  // Lock body scroll when the modal is active
  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeVideo]);

  return (
    <section className="films section dark-bg" id="films">
      <div className="container">
        <div className="films-header">
          <span className="films-badge">Selected Cinematic Works</span>
          <h2 className="section-title display-font">Featured Films</h2>
        </div>
        
        <div className="films-container">
          {films.map((film, i) => (
            <FilmCard 
              key={i} 
              {...film} 
              index={i} 
              onPlay={handlePlayVideo}
            />
          ))}
        </div>
      </div>

      {/* Premium Cinematic Modal Overlay */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            className="film-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseVideo}
          >
            <button 
              className="film-modal-close" 
              onClick={handleCloseVideo} 
              aria-label="Close modal"
            >
              <X size={28} />
            </button>

            <motion.div 
              className="film-modal-content glass"
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="film-modal-video-wrapper">
                {/* Lazy load: render video tag only when modal is open */}
                <video 
                  src={activeVideo.url} 
                  controls 
                  autoPlay 
                  playsInline
                  className="film-modal-video"
                />
              </div>
              <div className="film-modal-info">
                <span className="film-modal-title display-font">{activeVideo.title}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Films;

