import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

// Import local assets
import img11 from '../assets/11.jpeg';
import img12 from '../assets/12.jpeg';
import img13 from '../assets/13.jpeg';
import img14 from '../assets/14.jpeg';

const galleryImages = [img11, img12, img13, img14];

const Home = () => {
  const navigate = useNavigate();
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  // Background Slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleEntry = (grade) => {
    navigate(`/booklet?grade=${grade}`);
  };

  return (
    <div className="home-container">
      {/* Background Slideshow */}
      <div className="hero-background">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentBgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="dynamic-bg-container"
          >
            <img 
              src={galleryImages[currentBgIndex]} 
              alt="SANDS Background" 
              className="dynamic-bg-media" 
            />
          </motion.div>
        </AnimatePresence>
        <div className="grid-overlay"></div>
        <div className="hologram-particles"></div>
      </div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-text-area"
        >
          <h1 className="hero-title">
            Welcome to <span className="highlight">SANDS</span>
          </h1>
          <p className="hero-subtitle">
            The next generation educational nexus. Select your operational protocol to commence learning sequence.
          </p>
        </motion.div>

        <div className="entry-portals">
          <motion.div
            className="portal-card grade-9"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleEntry(9)}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="portal-inner glass-panel">
              <div className="portal-hologram">09</div>
              <h2>Enter Grade 9</h2>
              <p>Initiate freshman protocols and foundational modules.</p>
              <div className="portal-action">
                <span>Access</span>
                <ChevronRight size={24} />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="portal-card grade-10"
            whileHover={{ scale: 1.05, rotateY: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleEntry(10)}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="portal-inner glass-panel">
              <div className="portal-hologram">10</div>
              <h2>Enter Grade 10</h2>
              <p>Initiate sophomore protocols and advanced simulations.</p>
              <div className="portal-action">
                <span>Access</span>
                <ChevronRight size={24} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Neat Gallery Display */}
        <motion.div 
          className="gallery-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <h3 className="gallery-title">Campus Highlights</h3>
          <div className="gallery-grid">
            {galleryImages.map((imgSrc, idx) => (
              <div key={idx} className="gallery-item glass-panel">
                <img src={imgSrc} alt={`Gallery ${idx + 1}`} />
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Home;
