import React from 'react';
import { motion } from 'framer-motion';

const VariantNav = ({ variants, activeIndex, onChange }) => {
  const activeVariant = variants[activeIndex];

  const handleNext = () => {
    onChange((activeIndex + 1) % variants.length);
  };

  const handlePrev = () => {
    onChange((activeIndex - 1 + variants.length) % variants.length);
  };

  return (
    <div style={styles.container} className="responsive-variant-nav-container">
      <motion.div 
        key={activeVariant.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="responsive-variant-index"
        style={styles.indexDisplay}
      >
        {activeVariant.id}
      </motion.div>
      
      <div style={styles.controls} className="responsive-variant-controls">
        <button style={styles.navBtn} onClick={handlePrev}>PREV &uarr;</button>
        <div style={styles.divider} className="responsive-variant-divider"></div>
        <button style={styles.navBtn} onClick={handleNext}>NEXT &darr;</button>
      </div>

      <div style={styles.indicators} className="responsive-variant-indicators">
        {variants.map((v, i) => (
          <div 
            key={v.id} 
            style={{
              ...styles.dot, 
              backgroundColor: i === activeIndex ? v.color : 'rgba(255, 255, 255, 0.2)',
              transform: i === activeIndex ? 'scale(1.5)' : 'scale(1)'
            }}
            onClick={() => onChange(i)}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: '5vw',
    pointerEvents: 'auto',
    gap: '40px',
  },
  indexDisplay: {
    fontSize: '6rem',
    fontWeight: 800,
    lineHeight: 1,
    color: 'transparent',
    WebkitTextStroke: '2px rgba(255, 255, 255, 0.2)',
    fontFamily: 'var(--font-heading)',
  },
  controls: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },
  navBtn: {
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '0.8rem',
    letterSpacing: '2px',
    cursor: 'pointer',
    opacity: 0.6,
    transition: 'opacity 0.3s ease',
  },
  divider: {
    width: '1px',
    height: '60px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  indicators: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    alignItems: 'center',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  }
};

export default VariantNav;
