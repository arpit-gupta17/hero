import React from 'react';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export default function MouseRig() {
  // Initiates mouse parallax event listeners with a smoothing factor of 0.05
  useMouseParallax(0.05);

  return null;
}
