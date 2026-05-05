import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Upload } from 'lucide-react';
import './Booklet.css';


const Booklet = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialGrade = queryParams.get('grade') === '9' ? 9 : 10;

  const [activeGrade, setActiveGrade] = useState(initialGrade);
  const [grade9Semester, setGrade9Semester] = useState(1);
  const [grade10Semester, setGrade10Semester] = useState(1);

  // Sync state with URL if it changes without remounting
  useEffect(() => {
    const gradeParam = queryParams.get('grade');
    if (gradeParam === '9' || gradeParam === '10') {
      setActiveGrade(parseInt(gradeParam));
    }
  }, [location.search]);


  return (
    <div className="booklet-container container">
      <header className="booklet-header">
        <h1>Digital <span className="highlight">Library</span></h1>
        <p>Access your holographic reading materials with immersive 3D viewing.</p>
        
        <div className="grade-toggle">
          <button 
            className={`toggle-btn ${activeGrade === 9 ? 'active cyan' : ''}`}
            onClick={() => setActiveGrade(9)}
          >
            Grade 9 Modules
          </button>
          <button 
            className={`toggle-btn ${activeGrade === 10 ? 'active purple' : ''}`}
            onClick={() => setActiveGrade(10)}
          >
            Grade 10 Modules
          </button>
        </div>
      </header>

      {activeGrade === 9 ? (
        <div className="grade-9-content">
          <div className="semester-toggle" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              className={`toggle-btn ${grade9Semester === 1 ? 'active cyan' : ''}`}
              onClick={() => setGrade9Semester(1)}
            >
              First Semester
            </button>
            <button 
              className={`toggle-btn ${grade9Semester === 2 ? 'active cyan' : ''}`}
              onClick={() => setGrade9Semester(2)}
            >
              Second Semester
            </button>
          </div>
          
          <div className="iframe-container glass-panel">
            <iframe 
              src={grade9Semester === 1 ? "https://online.fliphtml5.com/booklet1030/grade-9-first-semester/" : "https://online.fliphtml5.com/booklet1030/grade-9-second-semester/"} 
              seamless="seamless" 
              scrolling="no" 
              frameBorder="0" 
              allowTransparency="true" 
              allowFullScreen="true" 
              title={`Grade 9 Semester ${grade9Semester} Booklet`}>
            </iframe>
          </div>
        </div>
      ) : (
        <div className="grade-10-content">
          <div className="semester-toggle" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              className={`toggle-btn ${grade10Semester === 1 ? 'active purple' : ''}`}
              onClick={() => setGrade10Semester(1)}
            >
              First Semester
            </button>
            <button 
              className={`toggle-btn ${grade10Semester === 2 ? 'active purple' : ''}`}
              onClick={() => setGrade10Semester(2)}
            >
              Second Semester
            </button>
          </div>
          
          <div className="iframe-container glass-panel">
            <iframe 
              src={grade10Semester === 1 ? "https://online.fliphtml5.com/booklet1030/booklet-10th-Pdf-2025-2026/" : "https://online.fliphtml5.com/booklet1030/grade-10-second-semester/"} 
              seamless="seamless" 
              scrolling="no" 
              frameBorder="0" 
              allowTransparency="true" 
              allowFullScreen="true" 
              title={`Grade 10 Semester ${grade10Semester} Booklet`}>
            </iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booklet;
