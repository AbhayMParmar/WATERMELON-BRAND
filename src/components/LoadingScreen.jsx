import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading for the first X frames to ensure smooth initial render
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          onLoaded();
        }, 600); // short delay after reaching 100%
      }
      setProgress(Math.floor(currentProgress));
    }, 200);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      <motion.div 
        style={styles.container}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      >
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={styles.content}
        >
          <h2 style={styles.logo}>WATERMELON BRAND</h2>
          
          <div style={styles.progressContainer}>
            <div style={{...styles.progressBar, width: `${progress}%`}}>
              <div style={styles.wave}></div>
            </div>
          </div>
          
          <div style={styles.percentage}>
            Loading {progress}%
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#050505',
    zIndex: 9999,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '30px',
    width: '300px',
  },
  logo: {
    fontSize: '1.2rem',
    letterSpacing: '6px',
    fontWeight: 600,
    color: '#fff',
  },
  progressContainer: {
    width: '100%',
    height: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '4px',
    overflow: 'hidden',
    position: 'relative',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FF3B3B', // Default theme color
    transition: 'width 0.3s ease-out',
    position: 'relative',
    overflow: 'hidden',
  },
  wave: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '200%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
    animation: 'wave 1.5s infinite linear',
  },
  percentage: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    letterSpacing: '2px',
  }
};

// Add keyframes for wave animation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes wave {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(50%); }
  }
`;
document.head.appendChild(styleSheet);

export default LoadingScreen;
