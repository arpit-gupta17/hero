import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InsightCards from './InsightCards';

gsap.registerPlugin(ScrollTrigger);

export default function Insights() {
  const sectionRef = useRef();
  const titleContainerRef = useRef();
  const titleRef = useRef();
  const subRef = useRef();
  const cardsContainerRef = useRef();

  useEffect(() => {
    // ScrollTrigger timeline for the Insights section
    const ctx = gsap.context(() => {
      // Pin the `.insights` container inside the taller `.insights-wrap`
      ScrollTrigger.create({
        trigger: '.insights-wrap',
        start: 'top top',
        end: 'bottom bottom',
        pin: '.insights',
        pinSpacing: false
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.insights-wrap',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.0, // Scrub speed matching Lenis
        }
      });

      // 0 - 20%: Hero exit (camera and globe scale down handled in useHeroAnimation)

      // 20 - 40%: Insights Title transition
      // Starts blurred, large, low opacity, centered, and moves to top center shrinking
      tl.fromTo(titleRef.current, 
        {
          y: '30vh', // Centered vertically in viewport
          scale: 1.8,
          filter: 'blur(20px)',
          opacity: 0.15,
        },
        {
          y: 0, // Top position
          scale: 1.0,
          filter: 'blur(0px)',
          opacity: 1.0,
          duration: 1.0,
          ease: 'power2.inOut'
        },
        0.2 // Starts at 20% scroll
      );

      // 40 - 55%: Subtitle appears (opacity, blur, translateY)
      tl.fromTo(subRef.current,
        {
          y: 20,
          filter: 'blur(10px)',
          opacity: 0,
        },
        {
          y: 0,
          filter: 'blur(0px)',
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out'
        },
        0.45 // Starts at 45% scroll
      );

      // 55 - 100%: Cards reveal sequentially
      // Trigger card staggering inside child using nested selector
      const cards = cardsContainerRef.current.querySelectorAll('.card');
      
      cards.forEach((card, idx) => {
        const startPoint = 0.58 + idx * 0.12; // Sequentially stagger card triggers
        
        tl.fromTo(card,
          {
            y: 70,
            scale: 0.92,
            filter: 'blur(8px)',
            opacity: 0,
            clipPath: 'inset(100% 0% 0% 0%)' // Staggered clip-path reveal
          },
          {
            y: 0,
            scale: 1.0,
            filter: 'blur(0px)',
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.8,
            ease: 'power3.out'
          },
          startPoint
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="insights-wrap" id="insights-wrap">
      <div className="insights">
        
        {/* Sticky Title Wrapper */}
        <div ref={titleContainerRef} className="insights-title-container">
          <h2 ref={titleRef} className="insights-title">
            Insights
          </h2>
          <p ref={subRef} className="insights-sub">
            Stay ahead of the curve with expert articles, industry trends, and actionable guides — written by our team for builders, founders, and operators.
          </p>
        </div>

        {/* Article Cards Grid */}
        <div ref={cardsContainerRef} style={{ width: '100%' }}>
          <InsightCards />
        </div>

      </div>
    </section>
  );
}
