import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OverlayContent = ({ variant, progress }) => {
  // Fade out the overlay slightly as you scroll down
  const opacity = Math.max(0, 1 - progress * 2.5);
  
  return (
    <motion.div 
      style={{ opacity }}
      className="overlay-content-wrapper"
    >
      <div className="responsive-hero-container" style={styles.container}>
        <AnimatePresence mode="wait">
          <motion.div
            key={variant.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={styles.content}
          >
            <motion.p 
              style={styles.subtitle}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {variant.subtitle}
            </motion.p>
            
            <motion.h1 
              className="responsive-hero-title"
              style={styles.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
            >
              {variant.name}
            </motion.h1>
            
            <motion.p 
              className="responsive-hero-desc"
              style={styles.description}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {variant.description}
            </motion.p>

            <motion.div 
              style={styles.buttonGroup}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <button 
                style={{...styles.primaryBtn, backgroundColor: variant.color}}
                onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.filter = 'brightness(1)'}
              >
                Buy Now
              </button>
              <button 
                style={styles.secondaryBtn}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.borderColor = variant.color;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }}
              >
                Try It
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const styles = {
  container: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '10vw',
    width: '45vw',
    pointerEvents: 'auto',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  subtitle: {
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '4px',
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  title: {
    fontSize: '5vw',
    lineHeight: '1.1',
    textTransform: 'uppercase',
    fontWeight: 800,
    margin: '10px 0',
  },
  description: {
    fontSize: '1.125rem',
    lineHeight: '1.6',
    color: '#e5e5e5',
    maxWidth: '400px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px',
    marginTop: '20px',
  },
  primaryBtn: {
    padding: '16px 36px',
    borderRadius: '100px',
    border: 'none',
    color: '#000',
    fontWeight: 600,
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'filter 0.3s ease',
  },
  secondaryBtn: {
    padding: '16px 36px',
    borderRadius: '100px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    backgroundColor: 'transparent',
    color: '#fff',
    fontWeight: 600,
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  }
};

export default OverlayContent;
