import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Image, Video, Save } from 'lucide-react';
import './Admin.css';

const Admin = () => {
  const [mediaList, setMediaList] = useState([]);
  const [newUrl, setNewUrl] = useState('');
  const [newType, setNewType] = useState('image'); // 'image' or 'video'

  useEffect(() => {
    // Load from local storage on mount
    const stored = localStorage.getItem('sands_media');
    if (stored) {
      setMediaList(JSON.parse(stored));
    }
  }, []);

  const handleAddMedia = (e) => {
    e.preventDefault();
    if (!newUrl.trim()) return;

    const newItem = {
      id: Date.now().toString(),
      url: newUrl.trim(),
      type: newType
    };

    const updatedList = [...mediaList, newItem];
    setMediaList(updatedList);
    localStorage.setItem('sands_media', JSON.stringify(updatedList));
    setNewUrl('');
  };

  const handleRemoveMedia = (id) => {
    const updatedList = mediaList.filter(item => item.id !== id);
    setMediaList(updatedList);
    localStorage.setItem('sands_media', JSON.stringify(updatedList));
  };

  return (
    <div className="admin-container container">
      <header className="admin-header">
        <h1>Media <span className="highlight">Control Panel</span></h1>
        <p>Manage images and video links displayed on the Nexus home screen.</p>
      </header>

      <div className="admin-content grid-layout">
        <div className="add-media-section glass-panel">
          <h2>Add New Media Link</h2>
          <form onSubmit={handleAddMedia} className="add-media-form">
            <div className="form-group">
              <label>Media Type</label>
              <div className="type-toggle">
                <button 
                  type="button"
                  className={`type-btn ${newType === 'image' ? 'active' : ''}`}
                  onClick={() => setNewType('image')}
                >
                  <Image size={18} /> Image
                </button>
                <button 
                  type="button"
                  className={`type-btn ${newType === 'video' ? 'active' : ''}`}
                  onClick={() => setNewType('video')}
                >
                  <Video size={18} /> Video
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Direct URL Link</label>
              <input 
                type="url" 
                placeholder="https://example.com/image.jpg" 
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                required
                className="admin-input"
              />
              <small className="form-help">Provide a direct link to an image (.jpg, .png) or video (.mp4).</small>
            </div>

            <button type="submit" className="admin-submit-btn">
              <Plus size={20} /> Add to Display
            </button>
          </form>
        </div>

        <div className="media-list-section glass-panel">
          <h2>Current Active Media ({mediaList.length})</h2>
          
          {mediaList.length === 0 ? (
            <div className="empty-state">
              <Image size={48} />
              <p>No media added yet. Add links to display them on the home screen.</p>
            </div>
          ) : (
            <div className="media-grid">
              <AnimatePresence>
                {mediaList.map(item => (
                  <motion.div 
                    key={item.id} 
                    className="media-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <div className="media-preview">
                      {item.type === 'image' ? (
                        <img src={item.url} alt="Preview" onError={(e) => e.target.src='https://via.placeholder.com/300x200?text=Invalid+Image'} />
                      ) : (
                        <video src={item.url} muted loop />
                      )}
                      <div className="media-type-badge">
                        {item.type === 'image' ? <Image size={14} /> : <Video size={14} />}
                      </div>
                    </div>
                    <div className="media-actions">
                      <span className="media-url" title={item.url}>{item.url}</span>
                      <button 
                        className="delete-btn" 
                        onClick={() => handleRemoveMedia(item.id)}
                        title="Remove Media"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
