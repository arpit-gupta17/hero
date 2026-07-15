import { useState, useEffect } from 'react';

/**
 * Performance monitor hook that calculates frame rate and adjusts quality tiers dynamically.
 * Tier definitions:
 * - 2: High Performance (full bloom, DOF, max resolution)
 * - 1: Medium Performance (standard bloom, disabled DOF, 1.5x DPR max)
 * - 0: Low Performance (basic rendering, no postprocessing, 1.0x DPR)
 */
export function usePerformance() {
  const [performanceTier, setPerformanceTier] = useState(2); // Default to High

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let frameTimes = [];
    const checkInterval = 100; // Check performance every 100 frames
    let animationFrameId;

    const measure = () => {
      const now = performance.now();
      const delta = now - lastTime;
      lastTime = now;

      // Skip the first frame to avoid startup lag anomaly
      if (frameCount > 0) {
        frameTimes.push(delta);
      }

      frameCount++;

      if (frameCount >= checkInterval) {
        // Calculate average frame time
        const avgFrameTime = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
        const fps = 1000 / avgFrameTime;

        // Determine performance tier
        if (fps < 38) {
          setPerformanceTier(0); // Low-end device
        } else if (fps < 50) {
          setPerformanceTier(1); // Mid-range device
        } else {
          setPerformanceTier(2); // High-performance device
        }

        // Reset tracking window
        frameCount = 0;
        frameTimes = [];
      }

      animationFrameId = requestAnimationFrame(measure);
    };

    animationFrameId = requestAnimationFrame(measure);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return performanceTier;
}
