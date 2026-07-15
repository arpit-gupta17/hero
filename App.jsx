import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import LoadingManager from './components/Hero/LoadingManager';
import Hero from './components/Hero/Hero';
import Insights from './components/Insights/Insights';

import { useHeroAnimation } from './hooks/useHeroAnimation';
import { usePerformance } from './hooks/usePerformance';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const performanceTier = usePerformance();
  const { isLoaded, loadingProgress, isIntroComplete } = useHeroAnimation();

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium smooth exponential easing
      smoothWheel: true,
      wheelMultiplier: 1.0
    });

    // 2. Synchronize Lenis scrolling with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Connect GSAP ticker to Lenis animation frame loop
    const gsapTicker = (time) => {
      lenis.raf(time * 1000);
    };
    
    gsap.ticker.add(gsapTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(gsapTicker);
    };
  }, []);

  return (
    <>
      {/* Cinematic Asset Preloader */}
      <LoadingManager isLoaded={isLoaded} progress={loadingProgress} />

      {/* Global Navigation Header (Standard design from reference) */}
      <header className="site-nav">
        <a className="brand" href="#">in<b>o</b>bux</a>
        <nav>
          <a href="#" className="active">Home</a>
          <a href="#">About us</a>
          <a href="#">Services</a>
          <a href="#">Projects</a>
          <a 
            href="#insights-wrap" 
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#insights-wrap').scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Insights
          </a>
        </nav>
        <a className="talk" href="#">Let's Talk</a>
      </header>

      {/* Landing Page Content Grid */}
      <main>
        {/* Cinematic WebGL Hero Canvas Section */}
        <Hero 
          performanceTier={performanceTier} 
          isIntroComplete={isIntroComplete} 
        />

        {/* Sticky pinned Insights cards section */}
        <Insights />
      </main>
    </>
  );
}
