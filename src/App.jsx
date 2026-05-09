import React, { useEffect, useState, useRef } from 'react';
import ParallaxCanvas from './components/ParallaxCanvas';
import OverlayContent from './components/OverlayContent';
import VariantNav from './components/VariantNav';
import Navbar from './components/Navbar';
import BelowTheFold from './components/BelowTheFold';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import HeroSocials from './components/HeroSocials';
import { VARIANTS } from './data';
import './index.css';

function App() {
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const requestRef = useRef();
  
  const handleScroll = () => {
    const scrollY = window.scrollY;
    // Hero section height is 400vh (see index.css), 300vh of actual scrolling
    const heroHeight = window.innerHeight * 3;
    
    let p = scrollY / heroHeight;
    if (p > 1) p = 1;
    if (p < 0) p = 0;
    
    targetProgress.current = p;
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      // Lerp for ultra-smooth motion
      currentProgress.current += (targetProgress.current - currentProgress.current) * 0.08;
      
      // Update state if difference is noticeable
      if (Math.abs(targetProgress.current - currentProgress.current) > 0.0001) {
        setProgress(currentProgress.current);
      }
      
      requestRef.current = requestAnimationFrame(updateProgress);
    };
    requestRef.current = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  const activeVariant = VARIANTS[activeVariantIndex];

  return (
    <>
      {loading && <LoadingScreen onLoaded={() => setLoading(false)} progress={loadingProgress} />}
      <Navbar />
      
      <div className="hero-scroll-container">
        <ParallaxCanvas 
          activeVariant={activeVariant} 
          progress={progress} 
          onProgress={setLoadingProgress}
        />
        
        <div className="hero-ui-layer">
          <OverlayContent variant={activeVariant} progress={progress} />
          <HeroSocials />
          <VariantNav 
            variants={VARIANTS} 
            activeIndex={activeVariantIndex} 
            onChange={setActiveVariantIndex} 
          />
        </div>
      </div>
      
      <div className="below-the-fold">
        <BelowTheFold variant={activeVariant} />
        <Footer />
      </div>
    </>
  );
}

export default App;
