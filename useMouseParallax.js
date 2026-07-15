import { useEffect, useRef } from 'react';
import { globalAnimationState } from './useHeroAnimation';

/**
 * Hook to track mouse movement and update coordinates in the global animation state.
 * Implements a lerped/damped coordinate tracking mechanism for premium motion styling.
 * 
 * @param {number} lerpFactor Smoothing speed multiplier (lower = slower/smoother)
 */
export function useMouseParallax(lerpFactor = 0.05) {
  const requestRef = useRef();

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Map coordinates to range [-1.0, 1.0]
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1; // standard webgl coordinate system

      globalAnimationState.mouseTarget.x = x;
      globalAnimationState.mouseTarget.y = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Frame update loop to smoothly lerp current position towards target position
    const updateMouse = () => {
      if (globalAnimationState.interactionActive) {
        globalAnimationState.mousePos.x += (globalAnimationState.mouseTarget.x - globalAnimationState.mousePos.x) * lerpFactor;
        globalAnimationState.mousePos.y += (globalAnimationState.mouseTarget.y - globalAnimationState.mousePos.y) * lerpFactor;
      } else {
        // Gently drift back to center if intro is not complete
        globalAnimationState.mousePos.x += (0 - globalAnimationState.mousePos.x) * 0.02;
        globalAnimationState.mousePos.y += (0 - globalAnimationState.mousePos.y) * 0.02;
      }
      
      requestRef.current = requestAnimationFrame(updateMouse);
    };

    requestRef.current = requestAnimationFrame(updateMouse);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  }, [lerpFactor]);
}
