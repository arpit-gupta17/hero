import { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Custom hook to monitor scroll progress on a specific target element or window scroll.
 * 
 * @param {string} triggerSelector Selector for the trigger element
 * @returns {number} Normalized progress [0, 1]
 */
export function useScrollProgress(triggerSelector = 'body') {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: triggerSelector,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setProgress(self.progress);
      }
    });

    return () => {
      trigger.kill();
    };
  }, [triggerSelector]);

  return progress;
}
