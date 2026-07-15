import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function LoadingManager({ isLoaded, progress }) {
  const overlayRef = useRef();
  const logoRef = useRef();

  useEffect(() => {
    // Staggered reveal of logo on load start
    gsap.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.2
    });
  }, []);

  useEffect(() => {
    if (isLoaded) {
      // Transition the preloader out using Awwwards style cubic easing
      gsap.to(overlayRef.current, {
        opacity: 0,
        yPercent: -100, // Slides upward out of view
        duration: 1.4,
        ease: 'power4.inOut',
        delay: 0.5,
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.display = 'none';
        }
      });
    }
  }, [isLoaded]);

  return (
    <div ref={overlayRef} className="loader-overlay">
      <div ref={logoRef} className="loader-logo">
        in<b>o</b>bux
      </div>
      <div className="loader-bar-bg">
        <div 
          className="loader-bar-fill" 
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="loader-text">
        Loading Digital Engine • {progress}%
      </div>
    </div>
  );
}
