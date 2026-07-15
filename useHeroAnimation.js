import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Shared global state object to keep frame updates fast and avoid React re-renders
export const globalAnimationState = {
  // Camera properties
  cameraPos: { x: 3, y: -10, z: 18 },
  cameraTarget: { x: 0, y: 0, z: 0 },
  fov: 45,
  
  // Shader/Visual progress states
  earthIntro: 0.0,
  tunnelIntro: 0.0,
  bloomIntensity: 0.5,
  focusDistance: 8.0,
  
  // Interactive triggers
  interactionActive: false,
  scrollProgress: 0.0,
  
  // Mouse interpolation storage
  mousePos: { x: 0, y: 0 },
  mouseTarget: { x: 0, y: 0 }
};

export function useHeroAnimation() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // 1. Simulate Asset/Particle Loading
    const loadTime = { value: 0 };
    gsap.to(loadTime, {
      value: 100,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => setLoadingProgress(Math.floor(loadTime.value)),
      onComplete: () => {
        setIsLoaded(true);
        triggerIntroTimeline();
      }
    });

    function triggerIntroTimeline() {
      const tl = gsap.timeline({
        onComplete: () => {
          globalAnimationState.interactionActive = true;
          setIsIntroComplete(true);
        }
      });

      // 0.0s - Camera starts low below viewport (x=3, y=-10, z=18)
      // Earth starts barely visible
      gsap.set(globalAnimationState.cameraPos, { x: 3, y: -10, z: 18 });
      gsap.set(globalAnimationState, { earthIntro: 0.0, tunnelIntro: 0.0, bloomIntensity: 0.2 });

      // 0.5s - Earth starts rising, Wire tunnel starts forming
      tl.to(globalAnimationState.cameraPos, {
        x: 1.5,
        y: -3.5,
        z: 12.0,
        duration: 1.0,
        ease: 'power2.inOut'
      }, 0.5);

      tl.to(globalAnimationState, {
        earthIntro: 0.6,
        tunnelIntro: 0.4,
        duration: 1.0,
        ease: 'power2.out'
      }, 0.5);

      // 1.5s - Camera moves upward, zooms out, Earth resolves
      tl.to(globalAnimationState.cameraPos, {
        x: 0.0,
        y: 0.0,
        z: 8.0,
        duration: 2.0,
        ease: 'power3.inOut'
      }, 1.5);

      tl.to(globalAnimationState, {
        earthIntro: 1.0,
        tunnelIntro: 1.0,
        bloomIntensity: 1.2,
        duration: 2.0,
        ease: 'power2.out'
      }, 1.5);

      // 3.5s - Camera settles, interaction turns on
      // (Fading in of text will be triggered via state updates in HeroText)
    }

    // 2. Scroll Trigger Orchestration
    // Connects Hero and Insights as one continuous scroll timeline
    const scrollCtx = gsap.context(() => {
      // Pin the hero section during scroll
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        endTrigger: '.insights-wrap',
        end: 'bottom bottom',
        pin: true,
        pinSpacing: false,
        onUpdate: (self) => {
          globalAnimationState.scrollProgress = self.progress;
        }
      });

      // Unified Scroll Timeline (GSAP-driven updates mapped to 3D state)
      const tlScroll = gsap.timeline({
        scrollTrigger: {
          trigger: '.insights-wrap',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1.2, // Smoothens the scrubbing effect
        }
      });

      // 0 - 20% scroll: Earth shrinks & shifts up, tunnel dissolves
      tlScroll.to(globalAnimationState.cameraPos, {
        x: 0,
        y: 1.5,
        z: 12.0, // Camera pushes back
        ease: 'power1.inOut'
      }, 0.0);

      tlScroll.to(globalAnimationState, {
        bloomIntensity: 0.35,
        focusDistance: 12.0,
        ease: 'power1.inOut'
      }, 0.0);

      // 20 - 40%: Insights Title transition (handled directly in DOM with ScrollTrigger pin)
      // 40 - 55%: Subtitle appears
      // 55 - 100%: Cards reveal stagger
    });

    return () => {
      scrollCtx.revert();
    };
  }, []);

  return { isLoaded, loadingProgress, isIntroComplete };
}
