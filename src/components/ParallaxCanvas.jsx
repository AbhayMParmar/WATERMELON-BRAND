import React, { useEffect, useRef, useState } from 'react';
import { TOTAL_FRAMES } from '../data';

const ParallaxCanvas = ({ activeVariant, progress }) => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const requestRef = useRef();

  useEffect(() => {
    const preloadedImages = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${paddedIndex}.png`;
      preloadedImages.push(img);
    }
    setImages(preloadedImages);
  }, []);

  useEffect(() => {
    if (!images.length || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame();
    };
    
    window.addEventListener('resize', updateSize);
    updateSize();
    
    function renderFrame() {
      // Calculate frame index based on progress (0 to 1)
      let frameIndex = Math.floor(progress * (TOTAL_FRAMES - 1));
      if (frameIndex < 0) frameIndex = 0;
      if (frameIndex >= TOTAL_FRAMES) frameIndex = TOTAL_FRAMES - 1;
      
      const img = images[frameIndex];
      if (img && img.complete) {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw background color
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Apply tint filter for different flavors
        ctx.filter = activeVariant.filter;
        
        // Cover logic
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }
        
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        
        // Reset filter
        ctx.filter = 'none';
      }
    }
    
    // We tie rendering directly to progress updates or variant changes
    renderFrame();
    
    return () => window.removeEventListener('resize', updateSize);
  }, [images, progress, activeVariant]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none'
      }}
    />
  );
};

export default ParallaxCanvas;
