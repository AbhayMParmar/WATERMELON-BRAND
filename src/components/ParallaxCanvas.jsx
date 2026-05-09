import React, { useEffect, useRef, useState } from 'react';
import { TOTAL_FRAMES } from '../data';

const ParallaxCanvas = ({ activeVariant, progress, onProgress }) => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const requestRef = useRef();
  const lastFrameRef = useRef(-1);

  useEffect(() => {
    let loadedCount = 0;
    const preloadedImages = [];
    
    const imageLoaded = () => {
      loadedCount++;
      if (onProgress) {
        onProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100));
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${paddedIndex}.png`;
      img.onload = imageLoaded;
      img.onerror = imageLoaded; // Count errors as "loaded" to avoid blocking
      preloadedImages.push(img);
    }
    setImages(preloadedImages);
  }, []);

  const progressRef = useRef(progress);
  
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!images.length || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', updateSize);
    updateSize();
    
    const render = () => {
      const currentProgress = progressRef.current;
      let frameIndex = Math.floor(currentProgress * (TOTAL_FRAMES - 1));
      if (frameIndex < 0) frameIndex = 0;
      if (frameIndex >= TOTAL_FRAMES) frameIndex = TOTAL_FRAMES - 1;
      
      const img = images[frameIndex];
      
      if (img && img.complete) {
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
      } else {
        // Fallback clear if image isn't ready
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      requestRef.current = requestAnimationFrame(render);
    };
    
    requestRef.current = requestAnimationFrame(render);
    
    return () => {
      window.removeEventListener('resize', updateSize);
      cancelAnimationFrame(requestRef.current);
    };
  }, [images]); // Only depends on images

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
        pointerEvents: 'none',
        backgroundColor: '#050505',
        filter: activeVariant.filter,
        transition: 'filter 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'filter'
      }}
    />
  );
};

export default ParallaxCanvas;
