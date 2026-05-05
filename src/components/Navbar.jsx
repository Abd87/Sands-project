import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Gamepad2, GraduationCap, Home as HomeIcon, Volume2, VolumeX } from 'lucide-react';
import './Navbar.css';
import sandsLogo from '../assets/sands logo.png';
import bgMusicFile from '../assets/bg.mp3';

const Navbar = () => {
  const location = useLocation();
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [bgAudio] = useState(() => new Audio(bgMusicFile));

  useEffect(() => {
    bgAudio.loop = true;
    bgAudio.volume = 0.3;
    
    // Clean up audio on unmount if needed
    return () => {
      bgAudio.pause();
    };
  }, [bgAudio]);

  const toggleAudio = () => {
    if (isAudioPlaying) {
      bgAudio.pause();
    } else {
      bgAudio.play().catch(e => console.error("Audio playback blocked:", e));
    }
    setIsAudioPlaying(!isAudioPlaying);
  };

  const navItems = [
    { path: '/', label: 'Nexus', icon: <HomeIcon size={20} /> },
    { path: '/booklet', label: 'Library', icon: <BookOpen size={20} /> },
    { path: '/games', label: 'Holodeck', icon: <Gamepad2 size={20} /> },
    { path: '/assessment', label: 'Command Center', icon: <GraduationCap size={20} /> },
  ];

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/" className="nav-brand">
          <img src={sandsLogo} alt="SANDS EDU" className="brand-logo" />
          <span className="brand-text">SANDS EDU</span>
        </Link>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
          <li>
            <button 
              onClick={toggleAudio} 
              className="nav-link" 
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem' }}
              title="Toggle Background Music"
            >
              {isAudioPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
