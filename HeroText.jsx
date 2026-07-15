import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function HeroText({ isIntroComplete }) {
  const containerRef = useRef();
  const titleRef = useRef();
  const paraRef = useRef();
  const buttonRef = useRef();
  const exploreRef = useRef();

  useEffect(() => {
    if (!isIntroComplete) return;

    // Split title words to apply staggered animations
    const words = titleRef.current.querySelectorAll('.word');
    
    const tl = gsap.timeline();

    // 1. Stagger Title words
    tl.to(words, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      duration: 1.0,
      stagger: 0.08,
      ease: 'power3.out'
    });

    // 2. Animate Subtitle Paragraph (fades in, moves up)
    tl.to(paraRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.5');

    // 3. Reveal CTA Button
    tl.to(buttonRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.4');

    // 4. Reveal Explore Spinner
    tl.to(exploreRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.6');

  }, [isIntroComplete]);

  // Split title string for word-by-word animation
  const titleText = "Build Smarter. Scale Faster. Grow Bigger.";
  const titleParts = titleText.split(" ");

  return (
    <div ref={containerRef} className="hero-copy">
      <h1 ref={titleRef}>
        {titleParts.map((word, idx) => {
          const isBlue = word.includes("Smarter.") || word.includes("Bigger.");
          const cleanWord = word;
          return (
            <span 
              key={idx} 
              className={`word ${isBlue ? 'blue' : ''}`}
              style={{
                display: 'inline-block',
                opacity: 0,
                transform: 'translateY(24px) scale(0.95)',
                filter: 'blur(10px)',
                marginRight: '0.22em'
              }}
            >
              {cleanWord}
            </span>
          );
        })}
      </h1>
      
      <p 
        ref={paraRef}
        style={{
          opacity: 0,
          transform: 'translateY(16px)',
          filter: 'blur(6px)'
        }}
      >
        Stop settling for average digital solutions. We deliver cutting-edge AI, web, mobile, and cloud systems engineered to push your business ahead of the competition — globally.
      </p>

      <div style={{ overflow: 'hidden' }}>
        <button 
          ref={buttonRef} 
          className="button"
          style={{
            opacity: 0,
            transform: 'translateY(30px)'
          }}
        >
          Start Your Project <span>→</span>
        </button>
      </div>

      <div 
        ref={exploreRef} 
        className="explore" 
        style={{ opacity: 0 }}
        onClick={() => {
          // Scroll smoothly to Insights on click
          document.querySelector('#insights-wrap').scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <svg viewBox="0 0 100 100">
          <defs>
            <path id="circlePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text fontSize="8.5" fill="#ffffff77" letterSpacing="2.8">
            <textPath href="#circlePath">EXPLORE MORE • EXPLORE MORE •</textPath>
          </text>
        </svg>
        <span className="play">▶</span>
      </div>
    </div>
  );
}
