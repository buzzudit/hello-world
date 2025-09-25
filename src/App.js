import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Fade in animation
    setTimeout(() => setIsVisible(true), 100);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className={`app ${isVisible ? 'fade-in' : ''}`}>
      <div className="container">
        <div className="header">
          <div className="logo">
            <span className="logo-icon">⚛️</span>
            <span className="logo-text">React</span>
          </div>
        </div>
        
        <main className="main-content">
          <h1 className="title">
            Hello, <span className="highlight">World!</span>
          </h1>
          
          <p className="subtitle">
            Welcome to your beautiful React application
          </p>
          
          <div className="time-display">
            <div className="time-label">Current Time</div>
            <div className="time-value">{formatTime(currentTime)}</div>
          </div>
          
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Fast</h3>
              <p>Built with modern React and optimized for performance</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful</h3>
              <p>Clean, modern design with smooth animations</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive</h3>
              <p>Works perfectly on desktop, tablet, and mobile</p>
            </div>
          </div>
          
          <div className="cta-section">
            <button 
              className="cta-button"
              onClick={() => alert('Hello from React! 👋')}
            >
              Say Hello!
            </button>
          </div>
        </main>
        
        <footer className="footer">
          <p>Built with ❤️ using React {React.version}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
